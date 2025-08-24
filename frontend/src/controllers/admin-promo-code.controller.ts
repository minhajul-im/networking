import { useDeleteCouponMutation } from "@/api/hooks/coupon/use-delete-coupon.mutation";
import { useGetCouponMutation } from "@/api/hooks/coupon/use-get-coupon.mutation";
import { useStatusCouponMutation } from "@/api/hooks/coupon/use-status-coupon.mutation";
import { useStoreCouponMutation } from "@/api/hooks/coupon/use-store-coupon.mutation";
import { useUpdateCouponMutation } from "@/api/hooks/coupon/use-update-coupon.mutation";
import { clearEditModal } from "@/redux/slice/edit-modal-slice";
import { RootStateType } from "@/redux/store";
import { promoCodeSchema, PromoCodeSchemaType } from "@/schemas/promo.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { PromoCodeType } from "@/types/promo.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

export const useStorePromoCode = () => {
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);

  const { mutate, isPending } = useStoreCouponMutation();

  const {
    reset,
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PromoCodeSchemaType>({
    resolver: zodResolver(promoCodeSchema),
    defaultValues: {
      isActive: false,
    },
  });

  const resetFn = () => {
    reset();
    setStartDate(undefined);
    setEndDate(undefined);
  };

  const submitFn = (data: PromoCodeSchemaType) => {
    if (!startDate || !endDate) {
      toast.error("Please select start and end date");
      return;
    }

    if (startDate > endDate) {
      toast.error("Start date cannot be greater than end date");
      return;
    }

    data.startDate = new Date(startDate).toISOString();
    data.endDate = new Date(endDate).toISOString();

    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<PromoCodeType>) => {
        if (res?.status) {
          toast.success(res.message);
          resetFn();
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);

  return {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    isPending,
    onSubmitFn,
    control,
    errors,
    register,
  };
};

export const useUpdatePromoCode = () => {
  const router = useRouter();

  const promo = useSelector(
    (state: RootStateType) => state.modal
  ) as PromoCodeType;

  useEffect(() => {
    if (!promo) {
      router.push("/admin/promo-code");
      return;
    }
  }, [promo, router]);

  const [startDate, setStartDate] = useState<Date | undefined>(
    promo?.startDate
  );
  const [endDate, setEndDate] = useState<Date | undefined>(promo?.endDate);

  const { mutate, isPending } = useUpdateCouponMutation();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PromoCodeSchemaType>({
    resolver: zodResolver(promoCodeSchema),
    defaultValues: {
      code: promo?.code ?? "",
      title: promo?.title ?? "",
      discountType: promo?.discountType ?? 0,
      discountValue: promo?.discountValue ?? 0,
      isActive: promo?.isActive ?? true,
      minOrderAmount: promo?.minOrderAmount ?? null,
      maxUses: promo?.maxUses ?? null,
    },
  });

  const submitFn = (data: PromoCodeSchemaType) => {
    if (!startDate || !endDate) {
      toast.error("Please select start and end date");
      return;
    }

    if (startDate > endDate) {
      toast.error("Start date cannot be greater than end date");
      return;
    }

    data.startDate = new Date(startDate).toISOString();
    data.endDate = new Date(endDate).toISOString();

    mutate(
      { id: promo.id, data },
      {
        onSuccess: (res: ApiResponseWithObject<PromoCodeType>) => {
          if (res?.status) {
            toast.success(res.message);
          }
        },
      }
    );
  };

  const onSubmitFn = handleSubmit(submitFn);

  return {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    isPending,
    onSubmitFn,
    control,
    errors,
    register,
  };
};
export const useStatusPromoCode = () => {
  const { mutate, isPending } = useStatusCouponMutation();

  const onSubmitFn = (promo: PromoCodeType) => {
    const data = {
      isActive: !promo.isActive,
    };
    mutate(
      { id: promo.id, data },
      {
        onSuccess: (res: ApiResponseWithObject<PromoCodeType>) => {
          if (res?.status) {
            toast.success(res.message);
          }
        },
      }
    );
  };

  return {
    isPending,
    onSubmitFn,
  };
};

export const useGetPromoCode = () => {
  const dispatch = useDispatch();
  const { isLoading, data, refetch } = useGetCouponMutation();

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

export const useDeletePromoCode = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteCouponMutation();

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
