"use client";

import React from "react";
import { Button } from "../ui/button";
import { AlertCircle, ShoppingCart } from "lucide-react";
import { useAddToSampleCart } from "@/controllers/user-sample.controller";
import { SampleType } from "@/types/sample.type";
import { useTranslations } from "next-intl";
import { ModalWrapper } from "../common/modal-wrapper";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

export const SampleButton = ({ sample }: { sample: SampleType }) => {
  const t = useTranslations("Sample");

  const {
    modalRef,
    modalConfig,
    isLoading,
    onHideModal,
    onAddToCart,
    onConfirmFn,
  } = useAddToSampleCart(sample);

  const sampleData = modalConfig.data as SampleType | undefined;

  return (
    <>
      <Button
        onClick={onAddToCart}
        isLoading={isLoading}
        disabled={isLoading}
        variant="active"
        className={cn("flex items-center h-8 sm:h-11")}>
        <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
        {t("buttons.order_sample")}
      </Button>

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "CONFIRM" && (
          <div className="flex flex-col items-center gap-3 text-center">
            <AlertCircle className="h-8 w-8 text-yellow-600" />
            <div className="flex items-center gap-1">
              <h3 className="text-lg font-semibold">
                {sampleData?.limitTitle || t("title_limit")}
              </h3>
              <Badge className="bg-red-50 text-red-600 border border-red-600">
                {`৳ ${sampleData?.price}`}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {sampleData?.limitDescription || t("description_limit")}
            </p>

            <div className="flex w-full flex-col gap-4 mt-2 sm:flex-row sm:justify-center">
              <Button
                variant="outline"
                onClick={onHideModal}
                className="w-full">
                {t("buttons.cancel")}
              </Button>
              <Button
                onClick={onConfirmFn}
                variant="destructive"
                className="w-full">
                {t("buttons.confirm")}
              </Button>
            </div>
          </div>
        )}
      </ModalWrapper>
    </>
  );
};
