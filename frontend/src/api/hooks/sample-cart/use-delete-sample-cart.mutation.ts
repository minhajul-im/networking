import { apiErrorHandler } from "@/api/error";
import { sample_cart_delete } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseSuccess } from "@/types/api.response.type";

const func = async (id: number, router: AppRouterInstance) => {
  try {
    const url = `${sample_cart_delete}/${id}`;
    const response = await axiosClient.delete(url);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useDeleteSampleCartMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["sample_cart_delete"],
    mutationFn: ({ id }: { id: number }) => func(id, router),
    onSuccess: (res: ApiResponseSuccess) => {
      if (res?.status) {
        revalidateQueryFn("get_sample_cart");
      }
    },
  });
};
