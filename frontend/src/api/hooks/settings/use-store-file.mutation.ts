import { apiErrorHandler } from "@/api/error";
import { files_upload } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseSuccess } from "@/types/api.response.type";

const func = async (
  data: FormData,
  router: AppRouterInstance,
  type: string
) => {
  try {
    const url = type ? `${files_upload}/image` : files_upload;

    const response = await axiosClient.post(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreFilesMutation = (type: string = "") => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["file_store"],
    mutationFn: (data: FormData) => func(data, router, type),
    onSuccess: (res: ApiResponseSuccess) => {
      if (res.status) {
        revalidateQueryFn("get_config");
      }
    },
  });
};
