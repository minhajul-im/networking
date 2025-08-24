import { apiErrorHandler } from "@/api/error";
import { category_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { CategoryStore, CategoryType } from "@/types/category.type";

const func = async (data: CategoryStore, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(category_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreCategoryMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["category_store"],
    mutationFn: (data: CategoryStore) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<CategoryType>) => {
      if (res.status) {
        revalidateQueryFn("get_category");
      }
    },
  });
};
