import { apiErrorHandler } from "@/api/error";
import { promo_code_use } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { UseCodeSchemaType } from "@/schemas/promo.schema";

const func = async (data: UseCodeSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(promo_code_use, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUseCouponMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["promo_code_use"],
    mutationFn: (data: UseCodeSchemaType) => func(data, router),
  });
};
