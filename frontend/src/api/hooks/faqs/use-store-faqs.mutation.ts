import { apiErrorHandler } from "@/api/error";
import { faqs_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { FaqCreateType } from "@/schemas/faqs.schema";
import { FaqType } from "@/types/faqs.type";

const func = async (data: FaqCreateType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(faqs_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreFaqsMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["faqs_store"],
    mutationFn: (data: FaqCreateType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<FaqType>) => {
      if (res.status) {
        revalidateQueryFn("get_faqs");
      }
    },
  });
};
