import { apiErrorHandler } from "@/api/error";
import { samples_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { DeliveryStatusType } from "@/types/product.type";
import { SampleType } from "@/types/sample.type";

const func = async (data: DeliveryStatusType, router: AppRouterInstance) => {
  try {
    const url = `${samples_update}/status/${data?.id}`;
    const response = await axiosClient.patch(url, data.data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStatusSampleMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["samples_update_status"],
    mutationFn: (data: DeliveryStatusType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<SampleType>) => {
      if (res.status) {
        revalidateQueryFn("get_samples");
      }
    },
  });
};
