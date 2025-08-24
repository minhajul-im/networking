import { apiErrorHandler } from "@/api/error";
import { distributor_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import {
  DistributorStoreType,
  DistributorType,
} from "@/types/distributor.type";

const func = async (data: DistributorStoreType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(distributor_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreDistributorMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["distributor_store"],
    mutationFn: (data: DistributorStoreType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<DistributorType>) => {
      if (res.status) {
        revalidateQueryFn("get_distributor");
      }
    },
  });
};
