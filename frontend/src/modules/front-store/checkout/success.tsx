"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircle, Package, Sparkles } from "lucide-react";
import { OrderType } from "@/types/order.type";
import { useTranslations } from "next-intl";

interface Props {
  orderDetails?: OrderType;
}

export const OrderSuccessModal = ({ orderDetails }: Props) => {
  const t = useTranslations("OrderSuccess");
  const [showCheckmark, setShowCheckmark] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [confetti, setConfetti] = useState<
    Array<{ id: number; left: number; delay: number }>
  >([]);

  useEffect(() => {
    setShowCheckmark(false);
    setShowContent(false);
    setConfetti([]);

    const checkmarkTimer = setTimeout(() => setShowCheckmark(true), 300);
    const contentTimer = setTimeout(() => setShowContent(true), 800);

    const confettiArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 1000,
    }));
    setConfetti(confettiArray);

    return () => {
      clearTimeout(checkmarkTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  return (
    <div className={cn("relative w-full")}>
      <div className="absolute inset-0 top-2 overflow-hidden pointer-events-none">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full z-50 animate-bounce"
            style={{
              left: `${piece.left}%`,
              animationDelay: `${piece.delay}ms`,
              animationDuration: "2s",
              transform: "translateY(-100vh)",
            }}
          />
        ))}
      </div>

      <div className="bg-white rounded-lg overflow-hidden w-full">
        <div className="pt-6 text-center">
          <div className="relative mb-6">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full relative overflow-hidden">
              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20" />
              <div className="absolute inset-2 bg-green-300 rounded-full animate-pulse opacity-30" />

              <CheckCircle
                className={`w-12 h-12 text-white relative z-10 transition-all duration-500 ${
                  showCheckmark ? "scale-100 rotate-0" : "scale-0 rotate-180"
                }`}
              />
            </div>

            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-yellow-400 animate-spin" />
            <Sparkles className="absolute -bottom-2 left-4 w-4 h-4 text-yellow-400 animate-bounce" />
          </div>
          <div
            className={`transition-all duration-500 delay-300 ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {t("title")} 🎉
            </h2>
            <p className="text-gray-600 mb-6">{t("thank_you")}</p>
          </div>

          <div
            className={`bg-gray-50 rounded-xl p-4 mb-6 transition-all duration-500 delay-500 ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">
                  {t("order_details")}
                </span>
              </div>
              <Badge className="bg-green-100 text-green-700 border-green-200">
                {t("confirmed")}
              </Badge>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t("order_number")}
                </span>
                <span className="font-mono font-medium">
                  {orderDetails?.orderId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t("total_amount")}
                </span>
                <span className="font-bold text-green-600">
                  {t("currency", {
                    value: orderDetails?.totalAmount as number,
                  })}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`space-y-3 transition-all duration-500 delay-700 ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "active" }),
                "w-full h-10 sm:h-12"
              )}>
              {t("continue_shopping")}
            </Link>
            <Link
              href={`/orders?orderId=${orderDetails?.orderId}`}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full h-10 sm:h-12"
              )}>
              {t("view_order_details")}
            </Link>
          </div>

          <p
            className={`text-xs text-gray-500 mt-6 transition-all duration-500 delay-1000 ${
              showContent ? "opacity-100" : "opacity-0"
            }`}>
            {t("confirmation_call")}
          </p>
        </div>
      </div>
    </div>
  );
};
