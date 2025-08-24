import { apiErrorHandler } from "@/api/error";
import { brand_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { BrandType } from "@/types/brand.type";

const func = async (data: FormData, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(brand_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreBrandMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["brand_store"],
    mutationFn: (data: FormData) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<BrandType>) => {
      if (res.status) {
        revalidateQueryFn("get_brand");
      }
    },
  });
};
