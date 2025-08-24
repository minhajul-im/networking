import { apiErrorHandler } from "@/api/error";
import { products_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { DeliveryStatusType, ProductType } from "@/types/product.type";

const func = async (data: DeliveryStatusType, router: AppRouterInstance) => {
  try {
    const url = data?.id
      ? `${products_update}/status/${data?.id}`
      : `${products_update}/all-status`;

    const response = await axiosClient.patch(url, data.data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStatusProductMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["products_update_status"],
    mutationFn: (data: DeliveryStatusType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<ProductType>) => {
      if (res.status) {
        revalidateQueryFn("get_products");
      }
    },
  });
};
