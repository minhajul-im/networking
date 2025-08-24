import { apiErrorHandler } from "@/api/error";
import { admin_signin } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { SignInSchemaType } from "@/schemas/admin.schema";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { AdminAuthData } from "@/types/admin.type";

const func = async (data: SignInSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(admin_signin, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useAdminSigninMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["admin_signin"],
    mutationFn: (data: SignInSchemaType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<AdminAuthData>) => {
      if (res.status) {
        revalidateQueryFn("admin_profile");
      }
    },
  });
};
