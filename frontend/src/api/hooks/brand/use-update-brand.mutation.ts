import { apiErrorHandler } from "@/api/error";
import { brand_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { BrandType } from "@/types/brand.type";

const func = async (data: FormData, id: number, router: AppRouterInstance) => {
  try {
    const url = `${brand_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateBrandMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["brand_update"],
    mutationFn: ({ data, id }: { data: FormData; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<BrandType>) => {
      if (res.status) {
        revalidateQueryFn("get_brand");
      }
    },
  });
};
