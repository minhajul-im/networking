import { apiErrorHandler } from "@/api/error";
import { checkout_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { OrderSchemaType } from "@/schemas/checkout.schema";
import { revalidateQueryFn } from "@/lib/query-client";

const func = async (data: OrderSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(checkout_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreCheckoutMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["checkout_store"],
    mutationFn: (data: OrderSchemaType) => func(data, router),
    onSuccess: (res) => {
      if (res?.status) {
        revalidateQueryFn("get_cart");
        revalidateQueryFn("get_sample_cart");
      }
    },
  });
};
