import { get_samples } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import toast from "react-hot-toast";
import {
  ApiResponseWithSample,
  SampleCartType,
  SampleType,
} from "@/types/sample.type";
import { useTranslations } from "next-intl";
import { useDispatch, useSelector } from "react-redux";
import { useStoreSampleCartMutation } from "@/api/hooks/sample-cart/use-store-sample-cart.mutation";
import { useLoading } from "@/hooks/use-loading";
import { RootStateType } from "@/redux/store";
import { addToSampleFn, removeSampleFn } from "@/redux/slice/sample-slice";
import { StoreSampleCartSchema } from "@/schemas/sample-cart.schema";
import { useDeleteSampleCartMutation } from "@/api/hooks/sample-cart/use-delete-sample-cart.mutation";
import { useGetSampleCartMutation } from "@/api/hooks/sample-cart/use-get-sample-cart.mutation";
import { useCallback, useEffect, useState } from "react";
import { useModal } from "@/hooks/use-modal";
import { useAuth } from "@/layouts/front-store/provider/auth";
import { queryOptions } from "@/lib/query-client";
import { useEventTrack } from "@/hooks/use-event-track";

export const useGetSampleCart = () => {
  const { token } = useAuth();
  const { isLoading, data } = useGetSampleCartMutation(token as string);

  return { data, isLoading };
};

export const useGetSampleById = () => {
  const router = useRouter();
  const params = useParams();

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const url = `${get_samples}/${params.id}`;

  const { data, isLoading, error } = useQuery<ApiResponseWithSample>({
    queryKey: ["samples", params.id],
    queryFn: () => fetchClient(url),
    ...queryOptions,
  });

  if (error) {
    toast.error(error.message);
    router.push("/server-error");
  }

  useEffect(() => {
    if (data && data?.data) setIsInitialLoad(false);
  }, [data]);

  return { isLoading: isInitialLoad || isLoading, data: data?.data };
};

export const useAddToSampleCart = (sample: SampleType) => {
  const { token } = useAuth();
  const dispatch = useDispatch();
  const t = useTranslations("Product");

  const { onTrackEvent } = useEventTrack();
  const { mutate } = useStoreSampleCartMutation();
  const { startLoading, stopLoading } = useLoading();
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();

  const sampleItems = useSelector((state: RootStateType) => state.sample.items);

  const exist = sampleItems?.find(
    (item: SampleCartType) => item.sampleId === sample.id
  );

  const onSuccessFn = (item: SampleCartType) => {
    dispatch(addToSampleFn(item));

    onTrackEvent(item.price);

    if (token) {
      const data = StoreSampleCartSchema.parse({
        sampleId: item.sampleId,
        price: item?.price,
        quantity: 1,
      });
      mutate(data, {
        onSuccess: (res: ApiResponseWithObject<SampleType>) => {
          if (res?.status) {
            stopLoading(item.id.toString());
            toast.success(t("added_to_cart"));
          }
        },
      });
    } else {
      toast.success(t("added_to_cart"));
      stopLoading(item.id.toString());
    }
  };

  const onAddToCart = () => {
    const item: SampleCartType = {
      id: sample.id,
      sampleId: sample.id,
      title: sample.title,
      limitTitle: sample.limitTitle,
      limitDescription: sample.limitDescription,
      quantity: 1,
      price: 0,
      isDelivery: sample.isDelivery,
      image: sample.images[0] || "/placeholder-image.jpg",
      type: sample.type,
    };

    if (exist) {
      toast.error(t("in_cart"));
      return;
    }

    if (sampleItems?.length > 0) {
      onShowModal("CONFIRM", sample.title, "max-w-xl", sample as SampleType);
      return;
    }
    onSuccessFn(item);
  };

  const onConfirmFn = () => {
    const item: SampleCartType = {
      id: sample.id,
      sampleId: sample.id,
      title: sample.title,
      limitTitle: sample.limitTitle,
      limitDescription: sample.limitDescription,
      quantity: 1,
      price: sample.price,
      isDelivery: sample.isDelivery,
      image: sample.images[0] || "/placeholder-image.jpg",
      type: sample.type,
    };
    onSuccessFn(item);
    onHideModal();
  };

  const isLoading = startLoading(sample.id.toString()) || false;

  return {
    modalRef,
    modalConfig,
    isLoading,
    onHideModal,
    onAddToCart,
    onConfirmFn,
  };
};

export const useRemoveSampleCart = () => {
  const { token } = useAuth();

  const dispatch = useDispatch();
  const t = useTranslations("Product");

  const { mutate } = useDeleteSampleCartMutation();
  const { startLoading, stopLoading } = useLoading();

  let isPending = false;

  const onDeleteFn = (id: number) => {
    isPending = startLoading(id.toString());

    dispatch(removeSampleFn(id));
    if (token) {
      mutate(
        { id },
        {
          onSuccess: (res: ApiResponseSuccess) => {
            if (res?.status) {
              stopLoading(id.toString());
              toast.success(t("removed_from_cart"));
            }
          },
        }
      );
    } else {
      stopLoading(id.toString());
      toast.success(t("removed_from_cart"));
    }
  };
  return { isPending, onDeleteFn };
};

export const useStoreSampleCart = () => {
  const { mutate } = useStoreSampleCartMutation();

  const sampleItems = useSelector((state: RootStateType) => state.sample.items);

  const backupSample = useCallback(() => {
    return sampleItems?.map((item: SampleCartType) => ({
      sampleId: item.sampleId,
      price: item.price,
      quantity: item.quantity,
    }));
  }, [sampleItems]);

  const onStoreSample = () => {
    const sampleBackup = backupSample();
    if (sampleBackup?.length > 0) {
      sampleBackup?.map((item) => mutate(item));
    }
  };

  return { onStoreSample };
};
