import { useDispatch, useSelector } from "react-redux";
import { calculateFinalTotals, hasFreeDelivery } from "@/helper/helper";
import { cities } from "@/constant";
import { AddressType } from "@/types/address.type";
import { RootStateType } from "@/redux/store";
import { useState } from "react";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { useTranslations } from "next-intl";
import { PromoCodeUseType } from "@/types/promo.type";
import {
  BDPaymentSchema,
  OrderSchema,
  OrderSchemaType,
} from "@/schemas/checkout.schema";
import { BDPaymentType } from "@/types/checkout.type";
import { useStoreCheckoutMutation } from "@/api/hooks/checkout/use-store-checkout.mutation";
import { clearCartFn } from "@/redux/slice/cart-slice";
import { clearSampleFn } from "@/redux/slice/sample-slice";
import { useConfig } from "@/layouts/front-store/provider/config";
import { ModalShowType } from "@/types/common.type";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { OrderType } from "@/types/order.type";

export const useDelivery = (selected: AddressType | null) => {
  const { config } = useConfig();

  const cartItems = useSelector((state: RootStateType) => state.cart.items);

  const city = cities.find((item) => item.value === selected?.city);

  const getDeliveryFees = () => {
    const inSideDhaka = city?.value === 1;

    return {
      productFee: inSideDhaka
        ? config?.productFeeDhaka
        : config?.productFeeOutsideDhaka,
      sampleFee: inSideDhaka
        ? config?.sampleFeeDhaka
        : config?.sampleFeeOutsideDhaka,
    };
  };

  const determineDeliveryDisplay = () => {
    const { productFee, sampleFee } = getDeliveryFees();

    if (!city) return { amount: 0, isFree: false };

    if (hasFreeDelivery(cartItems)) {
      return { amount: 0, isFree: true };
    }

    if (cartItems?.length > 0) {
      return { amount: productFee, isFree: false };
    }

    return { amount: sampleFee, isFree: false };
  };

  return {
    deliveryInfo: determineDeliveryDisplay(),
    hasItems: cartItems?.length > 0,
  };
};

export const useCheckout = (onShowModal: ModalShowType) => {
  const dispatch = useDispatch();

  const t = useTranslations("Checkout");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [coupon, setCoupon] = useState<null | PromoCodeUseType>(null);
  const [selectAddress, setSelectAddress] = useState<AddressType | null>(null);
  const [paymentDetails, setPaymentDetails] = useState<BDPaymentType>({
    paymentNumber: "",
    transactionId: "",
  });

  const { deliveryInfo, hasItems } = useDelivery(selectAddress);

  const cartItems = useSelector((state: RootStateType) => state.cart.items);
  const sampleItems = useSelector((state: RootStateType) => state.sample.items);

  const totals = calculateFinalTotals(
    cartItems,
    sampleItems,
    coupon,
    deliveryInfo?.amount || 0
  );

  const { mutate, isPending } = useStoreCheckoutMutation();

  const isEmptyCart = cartItems.length === 0 && sampleItems.length === 0;

  const onCheckout = () => {
    if (!selectAddress) {
      toast.error(t("errors.no_address"));
      return null;
    }
    if (!paymentMethod) {
      toast.error(t("errors.no_payment"));
      return null;
    }
    if (!deliveryInfo) {
      toast.error(t("errors.no_delivery"));
      return null;
    }
    if (cartItems.length === 0 && sampleItems.length === 0) {
      toast.error(t("errors.empty_cart"));
      return null;
    }

    if (paymentMethod === "bkash") {
      try {
        BDPaymentSchema.parse(paymentDetails);
      } catch (error) {
        if (error instanceof z.ZodError) {
          error.errors.forEach((e) => toast.error(t(e.message)));
        }
        return null;
      }
    }

    const data = {
      shippingAddressId: selectAddress.id,
      promoCodeId: coupon?.id || null,
      totalAmount: totals.grandTotal,
      paymentType: paymentMethod,
      paymentNumber:
        paymentMethod === "bkash" ? paymentDetails.paymentNumber : null,
      transactionId:
        paymentMethod === "bkash" ? paymentDetails.transactionId : null,
      couponDiscount: totals.couponDiscount,
      totalDiscount: totals.couponDiscount,
      paymentStatus: "PENDING",
      deliveryFee: deliveryInfo.amount,
      deliveryStatus: "PROCESSING",
      orderStatus: "CONFIRMED",
      orderItems: [
        ...cartItems?.map((item) => ({
          productId: item.productId,
          sampleId: null,
          quantity: item.quantity,
          priceAtPurchase: item.discountPrice || item.price,
          itemType: "PRODUCT" as const,
        })),
        ...sampleItems?.map((item) => ({
          sampleId: item.sampleId,
          productId: null,
          quantity: item.quantity,
          priceAtPurchase: item.price,
          itemType: "SAMPLE" as const,
        })),
      ],
    };

    try {
      OrderSchema.parse(data);
    } catch (error) {
      if (error instanceof z.ZodError) {
        error.errors.forEach((e) => toast.error(t(e.message)));
      }
      return null;
    }

    mutate(data as OrderSchemaType, {
      onSuccess: (res: ApiResponseWithObject<OrderType>) => {
        if (res?.status) {
          dispatch(clearCartFn());
          dispatch(clearSampleFn());
          onShowModal(
            "SUCCESS",
            t("success"),
            "max-w-2xl",
            res?.data as OrderType
          );
        } else {
          onShowModal("FAIL", t("failure"), "max-w-2xl");
        }
      },
    });
  };

  return {
    coupon,
    hasItems,
    paymentMethod,
    selectAddress,
    paymentDetails,
    deliveryInfo,
    totals,
    isPending,
    isEmptyCart,
    setCoupon,
    onCheckout,
    setPaymentMethod,
    setSelectAddress,
    setPaymentDetails,
  };
};
