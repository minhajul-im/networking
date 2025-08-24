import { apiErrorHandler } from "@/api/error";
import { products_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (data: FormData, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(products_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreProductMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["products_store"],
    mutationFn: (data: FormData) => func(data, router),
  });
};
