import { apiErrorHandler } from "@/api/error";
import { distributor_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import {
  DistributorStatusType,
  DistributorType,
} from "@/types/distributor.type";

const func = async (
  data: DistributorStatusType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${distributor_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStatusDistributorMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["distributor_status"],
    mutationFn: ({ data, id }: { data: DistributorStatusType; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<DistributorType>) => {
      if (res.status) {
        revalidateQueryFn("get_distributor");
      }
    },
  });
};
