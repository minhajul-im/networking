"use client";

import React from "react";
import { PromoCodeForm } from "./form";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useUpdatePromoCode } from "@/controllers/admin-promo-code.controller";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const PromoCodeEditPage = () => {
  const {
    onSubmitFn,
    errors,
    control,
    register,
    isPending,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
  } = useUpdatePromoCode();

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/promo-code?refresh=true"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-sm text-gray-600">Back to promo code list</p>
          <h1 className="text-2xl font-semibold">Update Promo Code</h1>
        </div>
      </div>

      <PromoCodeForm
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        control={control}
        register={register}
        errors={errors}
        isLoading={isPending}
        onSubmitFn={onSubmitFn}
      />
    </div>
  );
};
