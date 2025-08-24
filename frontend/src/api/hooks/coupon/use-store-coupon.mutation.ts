import { apiErrorHandler } from "@/api/error";
import { promo_code_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { PromoCodeSchemaType } from "@/schemas/promo.schema";

const func = async (data: PromoCodeSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(promo_code_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreCouponMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["promo_code_store"],
    mutationFn: (data: PromoCodeSchemaType) => func(data, router),
  });
};
