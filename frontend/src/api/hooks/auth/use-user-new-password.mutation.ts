import { apiErrorHandler } from "@/api/error";
import { user_reset } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { UserResetPasswordType } from "@/schemas/user.schema";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { UserAuthResType } from "@/types/user.type";
import { revalidateQueryFn } from "@/lib/query-client";

const func = async (data: UserResetPasswordType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(user_reset, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUserNewPasswordMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["user_reset"],
    mutationFn: (data: UserResetPasswordType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<UserAuthResType>) => {
      if (res.status) {
        revalidateQueryFn("user_profile");
        revalidateQueryFn("get_cart");
        revalidateQueryFn("get_sample_cart");
      }
    },
  });
};
