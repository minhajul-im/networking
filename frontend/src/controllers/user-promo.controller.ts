import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useTranslations } from "next-intl";
import { PromoCodeUseType } from "@/types/promo.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { UseCodeSchema, UseCodeSchemaType } from "@/schemas/promo.schema";
import { useUseCouponMutation } from "@/api/hooks/coupon/use-use-coupon.mutation";

export const useUsePromoCode = (
  totalAmount: number,
  onCoupon: (s: PromoCodeUseType) => void
) => {
  const t = useTranslations("Coupon");

  const { mutate, isPending } = useUseCouponMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UseCodeSchemaType>({
    resolver: zodResolver(UseCodeSchema),
    defaultValues: {
      totalAmount,
    },
  });

  const submitFn = (data: UseCodeSchemaType) => {
    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<PromoCodeUseType>) => {
        if (res?.status) {
          onCoupon(res.data);
          toast.success(t("success", { amount: res?.data.totalDiscount }));
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);

  return { isPending, onSubmitFn, errors, register };
};
