import { apiErrorHandler } from "@/api/error";
import { cart_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { StoreCartType } from "@/schemas/cart.schema";
import { CartType } from "@/types/cart.type";

const func = async (data: StoreCartType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(cart_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreCartMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["cart_store"],
    mutationFn: (data: StoreCartType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<CartType>) => {
      if (res.status) {
        revalidateQueryFn("get_cart");
      }
    },
  });
};
