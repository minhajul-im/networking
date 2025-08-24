import { apiErrorHandler } from "@/api/error";
import { promo_code_status } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { PromoCodeType } from "@/types/promo.type";
import { PromoCodeStatusType } from "@/schemas/promo.schema";

const func = async (
  data: PromoCodeStatusType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${promo_code_status}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStatusCouponMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["promo_code_status"],
    mutationFn: ({ data, id }: { data: PromoCodeStatusType; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<PromoCodeType>) => {
      if (res.status) {
        revalidateQueryFn("get_promo_code");
      }
    },
  });
};
