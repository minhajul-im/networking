"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Address } from "./address";
import { Payment } from "./payment";
import { Coupon } from "./coupon";
import { ListItem } from "./list-item";
import { PaymentFormFields } from "./payment-form";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useCheckout } from "@/controllers/user-checkout.controller";
import { Badge } from "@/components/ui/badge";
import { MoveRight } from "lucide-react";
import { useModal } from "@/hooks/use-modal";
import { OrderSuccessModal } from "./success";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { useRouter } from "next/navigation";
import { OrderType } from "@/types/order.type";
import { OrderFailureModal } from "./failure";
import { NoSummary } from "./no-summary";
import { SectionTitle } from "@/components/common/section-title";

export const CheckoutPage = () => {
  const router = useRouter();
  const t = useTranslations("Checkout");

  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();

  const {
    coupon,
    hasItems,
    deliveryInfo,
    paymentMethod,
    selectAddress,
    paymentDetails,
    isPending,
    isEmptyCart,
    totals: { subtotal, itemDiscount, couponDiscount, grandTotal },
    setCoupon,
    onCheckout,
    setPaymentMethod,
    setSelectAddress,
    setPaymentDetails,
  } = useCheckout(onShowModal);

  const handleHide = () => {
    onHideModal();
    router.push("/");
  };

  return (
    <>
      <section className="mx-4 md:mx-0 mt-6 sm:mt-10 mb-16 sm:20">
        <SectionTitle title={t("title")} />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Address select={selectAddress} onSelect={setSelectAddress} />

            <Payment select={paymentMethod} onSelect={setPaymentMethod}>
              <PaymentFormFields
                paymentDetails={paymentDetails}
                onChangeFn={setPaymentDetails}
              />
            </Payment>
          </div>

          <div className="space-y-6">
            {isEmptyCart ? (
              <NoSummary />
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>{t("order_summary")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ListItem />

                  {hasItems && (
                    <Coupon
                      totalAmount={subtotal}
                      coupon={coupon}
                      onCoupon={setCoupon}
                    />
                  )}

                  <Separator />

                  <div className="space-y-2">
                    <LabelValue
                      label={t("price_breakdown.subtotal")}
                      value={`৳ ${subtotal}`}
                    />

                    {itemDiscount > 0 && (
                      <LabelValue
                        className="text-success"
                        label={t("price_breakdown.product_discount")}
                        value={`৳ ${itemDiscount}`}
                      />
                    )}

                    {couponDiscount > 0 && (
                      <LabelValue
                        className="text-success"
                        label={t("price_breakdown.coupon_discount")}
                        value={`৳ ${couponDiscount}`}
                      />
                    )}

                    <LabelValue label={t("price_breakdown.delivery_fee")}>
                      <>
                        {deliveryInfo.isFree ? (
                          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                            {t("price_breakdown.free")}
                          </Badge>
                        ) : (
                          <span className="font-medium">{`৳ ${deliveryInfo.amount}`}</span>
                        )}
                      </>
                    </LabelValue>

                    <Separator />

                    <LabelValue
                      className="font-bold text-lg"
                      label={t("price_breakdown.total")}
                      value={`৳ ${grandTotal}`}
                    />
                  </div>
                  <Button
                    isLoading={isPending}
                    disabled={isPending}
                    onClick={onCheckout}
                    variant="active">
                    <MoveRight className="mr-2 w-6 h-6 font-bold" />
                    {t("place_order")}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={handleHide}>
        {modalConfig.type === "SUCCESS" && (
          <OrderSuccessModal orderDetails={modalConfig.data as OrderType} />
        )}
        {modalConfig.type === "FAIL" && (
          <OrderFailureModal onClose={onHideModal} />
        )}
      </ModalWrapper>
    </>
  );
};

interface Props {
  className?: string;
  children?: string | number | React.ReactNode;
  label: string;
  value?: number | string;
}

const LabelValue = ({ className, label, value, children }: Props) => {
  return (
    <div className={cn("flex justify-between items-center", className)}>
      <span>{label}</span>
      {children ? (
        <span>{children}</span>
      ) : (
        <span className="font-medium">{value}</span>
      )}
    </div>
  );
};
