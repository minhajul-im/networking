import { apiErrorHandler } from "@/api/error";
import { contents_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { StoreContentSchemaType } from "@/schemas/content.schema";

const func = async (
  data: StoreContentSchemaType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${contents_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateContentMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["contents_update"],
    mutationFn: ({ data, id }: { data: StoreContentSchemaType; id: number }) =>
      func(data, id, router),
    onSuccess: (res) => {
      if (res.status) {
        revalidateQueryFn("get_contents");
      }
    },
  });
};
