import { apiErrorHandler } from "@/api/error";
import { user_signin } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { UserAuthResType } from "@/types/user.type";
import { UserSignInSchemaType } from "@/schemas/user.schema";

const func = async (data: UserSignInSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(user_signin, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUserSigninMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["user_signin"],
    mutationFn: (data: UserSignInSchemaType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<UserAuthResType>) => {
      if (res.status) {
        revalidateQueryFn("user_profile");
        revalidateQueryFn("get_cart");
        revalidateQueryFn("get_sample_cart");
      }
    },
  });
};
