import { apiErrorHandler } from "@/api/error";
import { contents_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { StoreContentSchemaType } from "@/schemas/content.schema";

const func = async (
  data: StoreContentSchemaType,
  router: AppRouterInstance
) => {
  try {
    const response = await axiosClient.post(contents_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreContentMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["contents_store"],
    mutationFn: (data: StoreContentSchemaType) => func(data, router),
    onSuccess: (res) => {
      if (res.status) {
        revalidateQueryFn("get_contents");
      }
    },
  });
};
