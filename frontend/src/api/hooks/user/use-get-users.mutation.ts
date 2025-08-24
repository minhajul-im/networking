import { apiErrorHandler } from "@/api/error";
import { get_users } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { AxiosRequestConfig } from "axios";
import { UserFilterType } from "@/schemas/user.schema";

const func = async (filters: UserFilterType, router: AppRouterInstance) => {
  try {
    const config: AxiosRequestConfig = {
      params: filters,
    };

    const response = await axiosClient.get(get_users, config);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useGetUsersMutation = (
  filters: UserFilterType = { page: 1, perPage: 10 }
) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["get_users", JSON.stringify(filters)],
    queryFn: () => func(filters, router),
  });
};
