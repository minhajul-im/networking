"use client";

import { useTranslations } from "next-intl";
import { XCircle, RefreshCw, MessageCircle, AlertTriangle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface OrderFailureModalProps {
  onClose: () => void;
  errorMessage?: string;
  errorCode?: string;
}

export const OrderFailureModal = ({
  onClose,
  errorMessage,
  errorCode = "PAYMENT_DECLINED",
}: OrderFailureModalProps) => {
  const t = useTranslations("OrderFailure");
  const [showIcon, setShowIcon] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    setShowIcon(false);
    setShowContent(false);
    setShake(false);

    const iconTimer = setTimeout(() => {
      setShowIcon(true);
      setShake(true);
    }, 300);

    const contentTimer = setTimeout(() => setShowContent(true), 800);
    const shakeTimer = setTimeout(() => setShake(false), 1000);

    return () => {
      clearTimeout(iconTimer);
      clearTimeout(contentTimer);
      clearTimeout(shakeTimer);
    };
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
      <div className="text-center pt-6">
        <div className="relative mb-6">
          <div
            className={`inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-red-400 to-rose-500 rounded-full relative overflow-hidden ${
              shake ? "animate-bounce" : ""
            }`}>
            <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-20" />
            <XCircle
              className={`w-12 h-12 text-white relative z-10 transition-all duration-500 ${
                showIcon ? "scale-100 rotate-0" : "scale-0 rotate-180"
              }`}
            />
          </div>
          <AlertTriangle className="absolute -top-2 right-4 w-6 h-6 text-orange-400 animate-pulse" />
        </div>

        <div
          className={`transition-all duration-500 delay-300 ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {t("title")} 😞
          </h2>
          <p className="text-gray-600 mb-6">{t("subtitle")}</p>
        </div>

        <div
          className={`mb-6 transition-all duration-500 delay-500 ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}>
          <Alert className="border-red-200 bg-red-50 text-left">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              <strong className="block mb-1">
                {errorMessage || t("default_error_message")}
              </strong>
              <span className="text-red-600 text-sm">
                {t("error_instruction")}
              </span>
            </AlertDescription>
          </Alert>

          <p className="text-xs text-gray-500 mt-2">
            {t("error_code_label")}:
            <span className="font-mono bg-gray-100 px-2 py-1 rounded">
              {errorCode}
            </span>
          </p>
        </div>

        <div
          className={`space-y-3 transition-all duration-500 delay-700 ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}>
          <Button
            onClick={onClose}
            className={cn(
              "w-full h-10 md:h-12 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 transition-all duration-200"
            )}>
            <RefreshCw className="w-4 h-4 mr-2" />
            {t("try_again_button")}
          </Button>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full h-12 hover:bg-gray-50 transition-all duration-200 bg-transparent"
            )}>
            <MessageCircle className="w-4 h-4 mr-2" />
            {t("contact_support_button")}
          </Link>
        </div>

        <p
          className={`text-xs text-gray-500 mt-6 transition-all duration-500 delay-1000 ${
            showContent ? "opacity-100" : "opacity-0"
          }`}>
          {t("footer_message")}
        </p>
      </div>
    </div>
  );
};
