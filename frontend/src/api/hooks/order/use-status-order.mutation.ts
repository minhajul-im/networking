import { apiErrorHandler } from "@/api/error";
import { update_orders } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseSuccess } from "@/types/api.response.type";
import { OrderUpdateType } from "@/schemas/order.schema";

const func = async (
  data: OrderUpdateType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${update_orders}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStatusOrderMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["update_orders_status"],
    mutationFn: ({ id, data }: { id: number; data: OrderUpdateType }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseSuccess) => {
      if (res.status) {
        revalidateQueryFn("get_orders");
      }
    },
  });
};
