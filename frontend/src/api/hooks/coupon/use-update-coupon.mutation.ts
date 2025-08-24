import { apiErrorHandler } from "@/api/error";
import { promo_code_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { PromoCodeSchemaType } from "@/schemas/promo.schema";
const func = async (
  data: PromoCodeSchemaType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${promo_code_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateCouponMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["promo_code_update"],
    mutationFn: ({ data, id }: { data: PromoCodeSchemaType; id: number }) =>
      func(data, id, router),
  });
};
