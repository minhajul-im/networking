import { apiErrorHandler } from "@/api/error";
import { product_config_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { ProductConfigSchemaType } from "@/schemas/product-config.schema";
import { ProductConfigType } from "@/types/product-config";

const func = async (
  data: ProductConfigSchemaType,
  router: AppRouterInstance
) => {
  try {
    const response = await axiosClient.post(product_config_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreProductConfigMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["product_config_store"],
    mutationFn: (data: ProductConfigSchemaType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<ProductConfigType>) => {
      if (res.status) {
        revalidateQueryFn("get_product_config");
      }
    },
  });
};
