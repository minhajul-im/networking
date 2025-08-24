import { apiErrorHandler } from "@/api/error";
import { products_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (data: FormData, id: number, router: AppRouterInstance) => {
  try {
    const url = `${products_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateProductMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["products_update"],
    mutationFn: ({ data, id }: { data: FormData; id: number }) =>
      func(data, id, router),
  });
};
