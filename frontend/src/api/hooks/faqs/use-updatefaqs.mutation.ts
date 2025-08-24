import { apiErrorHandler } from "@/api/error";
import { faqs_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { FaqCreateType } from "@/schemas/faqs.schema";
import { FaqType } from "@/types/faqs.type";

const func = async (
  data: FaqCreateType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${faqs_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateFaqsMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["faqs_update"],
    mutationFn: ({ data, id }: { data: FaqCreateType; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<FaqType>) => {
      if (res.status) {
        revalidateQueryFn("get_faqs");
      }
    },
  });
};
