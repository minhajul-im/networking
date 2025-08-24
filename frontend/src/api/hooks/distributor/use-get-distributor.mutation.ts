import { apiErrorHandler } from "@/api/error";
import { get_distributor } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { DistributorFilterType } from "@/types/distributor.type";
import { getFilterableUrl } from "@/helper/helper";

const func = async (
  router: AppRouterInstance,
  filter: DistributorFilterType = {}
) => {
  try {
    const url = getFilterableUrl(get_distributor, filter);
    const response = await axiosClient.get(url);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useGetDistributorMutation = (
  filter: DistributorFilterType = {}
) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["get_distributor", JSON.stringify(filter)],
    queryFn: () => func(router, filter),
  });
};
