import { apiErrorHandler } from "@/api/error";
import { category_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { CategoryStore, CategoryType } from "@/types/category.type";

const func = async (
  data: CategoryStore,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${category_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateCategoryMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["category_update"],
    mutationFn: ({ data, id }: { data: CategoryStore; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<CategoryType>) => {
      if (res.status) {
        revalidateQueryFn("get_category");
      }
    },
  });
};
