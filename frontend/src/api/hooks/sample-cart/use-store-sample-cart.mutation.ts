import { apiErrorHandler } from "@/api/error";
import { sample_cart_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { StoreSampleCartType } from "@/schemas/sample-cart.schema";
import { SampleType } from "@/types/sample.type";

const func = async (data: StoreSampleCartType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(sample_cart_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreSampleCartMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["sample_cart_store"],
    mutationFn: (data: StoreSampleCartType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<SampleType>) => {
      if (res.status) {
        revalidateQueryFn("get_sample_cart");
      }
    },
  });
};
