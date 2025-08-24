import { apiErrorHandler } from "@/api/error";
import { get_orders } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { OrderFilterType } from "@/schemas/order.schema";
import { AxiosRequestConfig } from "axios";

const func = async (filters: OrderFilterType, router: AppRouterInstance) => {
  try {
    const config: AxiosRequestConfig = {
      params: filters,
    };

    const response = await axiosClient.get(get_orders, config);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useGetOrderMutation = (
  filters: OrderFilterType = { page: 1, perPage: 10 }
) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["get_orders", JSON.stringify(filters)],
    queryFn: () => func(filters, router),
  });
};
