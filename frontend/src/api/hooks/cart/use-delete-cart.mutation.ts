import { apiErrorHandler } from "@/api/error";
import { cart_delete } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseSuccess } from "@/types/api.response.type";

const func = async (id: number, router: AppRouterInstance) => {
  try {
    const url = `${cart_delete}/${id}`;
    const response = await axiosClient.delete(url);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useDeleteCartMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["cart_delete"],
    mutationFn: ({ id }: { id: number }) => func(id, router),
    onSuccess: (res: ApiResponseSuccess) => {
      if (res?.status) {
        revalidateQueryFn("get_cart");
      }
    },
  });
};
