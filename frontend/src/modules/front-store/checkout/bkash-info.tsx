"use client";

import { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { CopyButton } from "@/components/common/copy-button";
import { PaymentMethod } from "@/types/checkout.type";

interface BkashInFoProps {
  select: string;
  number: string;
  method: PaymentMethod;
  children: ReactNode;
}

export const BkashInfo = ({
  select,
  method,
  number,
  children,
}: BkashInFoProps) => {
  const t = useTranslations("Payment");
  return (
    <AnimatePresence>
      {select === method.value && method.value === "bkash" && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="overflow-hidden">
          <div className="p-4 bg-muted rounded-lg mt-2">
            <div className="mb-4">
              <h3 className="font-medium text-lg">
                {t("methods.bkash.instructions.title")}
              </h3>

              <div className="flex flex-col md:flex-row items-center gap-2">
                <p className="text-sm text-muted-foreground">
                  {t("methods.bkash.instructions.description_1st")}
                </p>
                <div className="flex items-center gap-2 m-0 pl-2 rounded-lg border">
                  <span className="font-semibold text-sm text-foreground">
                    {number}
                  </span>
                  <CopyButton
                    id={number}
                    successText={t("methods.bkash.copy_success")}
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  {t("methods.bkash.instructions.description_2nd")}
                </p>
              </div>
            </div>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
