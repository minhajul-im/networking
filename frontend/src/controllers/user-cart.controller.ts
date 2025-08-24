import { useDeleteCartMutation } from "@/api/hooks/cart/use-delete-cart.mutation";
import { useGetCartMutation } from "@/api/hooks/cart/use-get-cart.mutation";
import { useStoreCartMutation } from "@/api/hooks/cart/use-store-cart.mutation";
import { useUpdateCartMutation } from "@/api/hooks/cart/use-update-cart.mutation";
import { useGetSampleCartMutation } from "@/api/hooks/sample-cart/use-get-sample-cart.mutation";
import { useEventTrack } from "@/hooks/use-event-track";
import { useLoading } from "@/hooks/use-loading";
import { useAuth } from "@/layouts/front-store/provider/auth";
import {
  addToCartFn,
  decrementFn,
  incrementFn,
  removeFromCartFn,
  setCartFn,
} from "@/redux/slice/cart-slice";
import { setSampleFn } from "@/redux/slice/sample-slice";
import { RootStateType } from "@/redux/store";
import { StoreCartSchema } from "@/schemas/cart.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { CartItem, CartType } from "@/types/cart.type";
import { ProductType } from "@/types/product.type";
import { SampleCartWithSample } from "@/types/sample.type";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

export const useGetUserCart = () => {
  const { token } = useAuth();
  const dispatch = useDispatch();
  const { isLoading, data } = useGetCartMutation(token as string);
  const { isLoading: loading, data: sample } = useGetSampleCartMutation(
    token as string
  );

  useEffect(() => {
    if (!isLoading && data && data?.data) {
      const format = data?.data?.map((item: CartType) => ({
        id: item.id,
        productId: item.product.id,
        title: item.product.title,
        packet: item.product.packet,
        isDeliveryFree: item.product.isDelivery,
        quantity: item.quantity,
        image: item.product.images[0] || "/placeholder-image.jpg",
        price: item.product.price,
        discountPrice: item.product.discountPrice,
        maxStock: item.product.quantityInStock,
      }));

      const result = data?.data?.length === 0 ? [] : format;

      dispatch(setCartFn(result));
    }
  }, [isLoading, data, dispatch]);

  useEffect(() => {
    if (!loading && sample && sample?.data) {
      const format = sample?.data?.map((item: SampleCartWithSample) => ({
        id: item.id,
        sampleId: item.sample.id,
        type: item.sample.type,
        title: item.sample.title,
        isDelivery: item.sample.isDelivery,
        limitTitle: item.sample.limitTitle,
        limitDescription: item.sample.limitDescription,
        price: item.price,
        quantity: item.quantity,
        image: item.sample.images[0] || "/placeholder-image.jpg",
      }));

      const result = sample?.data?.length === 0 ? [] : format;

      dispatch(setSampleFn(result));
    }
  }, [loading, sample, dispatch]);
};

export const useAddToCart = (product: ProductType) => {
  const { token } = useAuth();
  const dispatch = useDispatch();
  const t = useTranslations("Product");

  const { onTrackEvent } = useEventTrack();
  const { mutate } = useStoreCartMutation();
  const { mutate: updateHook } = useUpdateCartMutation();

  const [quantity, setQuantity] = useState(1);
  const { startLoading, stopLoading } = useLoading();

  const cartItems = useSelector((state: RootStateType) => state.cart.items);

  const exist = cartItems?.find(
    (item: CartItem) => item.productId === product.id
  );

  useEffect(() => {
    if (exist) {
      setQuantity(exist.quantity);
    }
  }, [exist]);

  const onIncrement = () => {
    if (product.quantityInStock && quantity < product.quantityInStock) {
      if (exist) {
        const newQuantity = exist.quantity + 1;
        dispatch(incrementFn({ id: exist.id, quantity: newQuantity }));
        if (token) {
          updateHook(
            { id: exist.id, data: { quantity: newQuantity } },
            {
              onSuccess: (res: ApiResponseWithObject<CartType>) => {
                if (res?.status) {
                  toast.success(
                    t("quantity_increased", { quantity: newQuantity })
                  );
                }
              },
            }
          );
        } else {
          toast.success(t("quantity_increased", { quantity: newQuantity }));
        }
      } else {
        setQuantity((prev) => prev + 1);
      }
    } else {
      toast.error(t("max_stock_reached"));
    }
  };

  const onDecrement = () => {
    if (quantity > 1) {
      if (exist) {
        const newQuantity = Math.max(1, exist.quantity - 1);
        dispatch(decrementFn({ id: exist.id, quantity: newQuantity }));
        if (token) {
          updateHook(
            { id: exist.id, data: { quantity: newQuantity } },
            {
              onSuccess: (res: ApiResponseWithObject<CartType>) => {
                if (res?.status) {
                  toast.success(
                    t("quantity_decreased", { quantity: newQuantity })
                  );
                }
              },
            }
          );
        } else {
          toast.success(t("quantity_decreased", { quantity: newQuantity }));
        }
      } else {
        setQuantity((prev) => prev - 1);
      }
    }
  };

  const onAddToCart = () => {
    if (product.quantityInStock === 0) {
      toast.error(t("out_of_stock"));
      return;
    }

    if (product.quantityInStock && quantity > product.quantityInStock) {
      toast.error(
        t("not_enough_stock", { available: product.quantityInStock })
      );
      return;
    }

    const item = {
      id: product.id,
      productId: product.id,
      packet: product.packet,
      title: product.title,
      quantity: quantity,
      isDeliveryFree: product.isDelivery,
      image: product.images[0] || "/placeholder-image.jpg",
      price: product.price,
      discountPrice: product.discountPrice,
      maxStock: product.quantityInStock,
    };
    const exist = cartItems?.find(
      (item: CartItem) => item.productId === product.id
    );

    if (exist) {
      toast.error(t("in_cart"));
      return;
    }

    dispatch(addToCartFn(item));

    onTrackEvent(item.price);

    if (token) {
      const data = StoreCartSchema.parse({
        productId: item.productId,
        quantity: item.quantity,
      });
      mutate(data, {
        onSuccess: (res: ApiResponseWithObject<CartType>) => {
          if (res?.status) {
            stopLoading(item.id.toString());
            toast.success(t("added_to_cart"));
          }
        },
      });
    } else {
      toast.success(t("added_to_cart"));
      stopLoading(item.id.toString());
    }
  };

  const isLoading = startLoading(product.id.toString()) || false;

  return { quantity, isLoading, onIncrement, onDecrement, onAddToCart };
};

export const useRemoveFromCart = () => {
  const { token } = useAuth();
  const dispatch = useDispatch();
  const t = useTranslations("Product");

  const { mutate } = useDeleteCartMutation();
  const { startLoading, stopLoading } = useLoading();

  let isLoading = false;

  const onDelete = (id: number) => {
    isLoading = startLoading(id.toString());

    dispatch(removeFromCartFn(id));
    if (token) {
      mutate(
        { id },
        {
          onSuccess: (res: ApiResponseSuccess) => {
            if (res?.status) {
              stopLoading(id.toString());
              toast.success(t("removed_from_cart"));
            }
          },
        }
      );
    } else {
      stopLoading(id.toString());
      toast.success(t("removed_from_cart"));
    }
  };
  return { isLoading, onDelete };
};

export const useStoreCart = () => {
  const { mutate } = useStoreCartMutation();
  const cartItems = useSelector((state: RootStateType) => state.cart.items);

  const backupCart = useCallback(() => {
    return cartItems?.map((item: CartItem) => ({
      productId: item.productId,
      quantity: item.quantity,
    }));
  }, [cartItems]);

  const onStoreCart = () => {
    const cartBackup = backupCart();
    if (cartBackup?.length > 0) {
      cartBackup?.map((item) => mutate(item));
    }
  };

  return { onStoreCart };
};
