"use client";

import { Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useUsePromoCode } from "@/controllers/user-promo.controller";
import { PromoCodeUseType } from "@/types/promo.type";

interface CouponProps {
  totalAmount: number;
  coupon: PromoCodeUseType | null;
  onCoupon: (s: PromoCodeUseType) => void;
}

export const Coupon = ({ totalAmount, coupon, onCoupon }: CouponProps) => {
  const t = useTranslations("Coupon");

  const { isPending, onSubmitFn, errors, register } = useUsePromoCode(
    totalAmount,
    onCoupon
  );

  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2">
        <Tag className="h-4 w-4" />
        {t("label")}
      </Label>
      <form onSubmit={onSubmitFn} className="flex gap-2">
        <Input
          className={cn(
            "focus:outline-none focus:ring-[1px] focus:ring-primary transition",
            errors?.code?.message && "ring-1 ring-red-500"
          )}
          {...register("code")}
          placeholder={t("placeholder")}
        />
        <Button
          isLoading={isPending}
          disabled={isPending}
          type="submit"
          variant="outline"
          className={cn("h-10")}>
          {t("apply")}
        </Button>
      </form>
      {coupon && (
        <div className="text-sm text-success">
          {t("success", { amount: coupon?.totalDiscount })}
        </div>
      )}
      {errors?.code?.message && (
        <div className="text-sm text-destructive">{t("required")}</div>
      )}
      {/* {errors?.code?.message && (
        <div className="text-sm text-destructive">{t("required")}</div>
      )} */}
    </div>
  );
};
