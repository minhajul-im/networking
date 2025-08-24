import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { DeliveryStatusType, ImageFile } from "@/types/product.type";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import toast from "react-hot-toast";
import { useStatusSampleMutation } from "@/api/hooks/sample/use-status-sample.mutation";
import { AdminSampleType, SampleType } from "@/types/sample.type";
import { useDeleteSampleMutation } from "@/api/hooks/sample/use-delete-sample.mutation";
import { StoreSampleSchema, StoreSampleType } from "@/schemas/sample.schema";
import { useStoreSampleMutation } from "@/api/hooks/sample/use-store-sample.mutation";
import { useUpdateSampleMutation } from "@/api/hooks/sample/use-update-sample.mutation";
import { useDispatch, useSelector } from "react-redux";
import { RootStateType } from "@/redux/store";
import { useGetSampleMutation } from "@/api/hooks/sample/use-get-sample.mutation";
import { useRouter, useSearchParams } from "next/navigation";
import { clearEditModal } from "@/redux/slice/edit-modal-slice";

export const useAdminGetSamples = () => {
  const dispatch = useDispatch();
  const { isLoading, data, refetch } = useGetSampleMutation();

  const searchParams = useSearchParams();

  useEffect(() => {
    dispatch(clearEditModal());
  }, [dispatch]);

  useEffect(() => {
    if (searchParams.get("refresh")) {
      refetch();
    }
  }, [refetch, searchParams]);

  return { data, isLoading };
};

export const useAdminStoreSample = () => {
  const initImg = Array(4).fill(null);
  const [images, setImages] = useState<ImageFile[]>(initImg);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<StoreSampleType>({
    resolver: zodResolver(StoreSampleSchema),
    defaultValues: {
      isDelivery: false,
    },
  });

  const { mutate, isPending } = useStoreSampleMutation();

  const submitFn = (data: StoreSampleType) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (typeof value !== "undefined") {
        formData.append(key, value === null ? "" : value.toString());
      }
    });

    images?.forEach((image) => {
      if (image?.file) {
        formData.append("images", image.file);
      }
    });

    mutate(formData, {
      onSuccess: (res: ApiResponseWithObject<SampleType>) => {
        if (res?.status) {
          toast.success(res.message);
          reset();
          setImages(initImg);
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);
  return {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  };
};

export const useAdminUpdateSample = () => {
  const router = useRouter();
  const sample = useSelector(
    (state: RootStateType) => state.modal
  ) as AdminSampleType;

  useEffect(() => {
    if (!sample) {
      router.push("/admin/samples");
      return;
    }
  }, [sample, router]);

  const initImg = Array(4)
    .fill(null)
    .map((_, index) => {
      return sample?.images && sample.images[index]
        ? {
            preview: sample.images[index]?.imageUrl,
            id: sample.images[index]?.id,
            isExisting: true,
          }
        : null;
    });

  const [images, setImages] = useState<ImageFile[]>(initImg);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<StoreSampleType>({
    resolver: zodResolver(StoreSampleSchema),
    defaultValues: {
      categoryId: sample?.categoryId,
      isDelivery: sample?.isDelivery,
      limitTitle: sample?.limitTitle,
      limitDescription: sample?.limitDescription,
      description: sample?.description,
      metaDescription: sample?.metaDescription,
      metaTitle: sample?.metaTitle,
      title: sample?.title,
      brandId: sample?.brandId,
      pis: sample?.pis,
      price: sample?.price,
    },
  });

  const { mutate, isPending } = useUpdateSampleMutation();

  const submitFn = (data: StoreSampleType) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (typeof value !== "undefined") {
        formData.append(key, value === null ? "" : value.toString());
      }
    });

    images?.forEach((image) => {
      if (image?.file) {
        formData.append("images", image.file);
      }
    });

    mutate(
      { id: sample.id, data: formData },
      {
        onSuccess: (res: ApiResponseWithObject<SampleType>) => {
          if (res?.status) {
            toast.success(res.message);
            reset();
          }
        },
      }
    );
  };

  const onSubmitFn = handleSubmit(submitFn);
  return {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  };
};

export const useAdminStatusSample = () => {
  const { mutate, isPending } = useStatusSampleMutation();

  const onSubmitFn = (data: DeliveryStatusType) => {
    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<SampleType>) => {
        if (res?.status) {
          toast.success(res.message);
        }
      },
    });
  };

  return { isPending, onSubmitFn };
};

export const useDeleteSample = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteSampleMutation();

  const onDeleteFn = (id: number) => {
    mutate(
      { id },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
          }
        },
      }
    );
  };

  return { isPending, onDeleteFn };
};
