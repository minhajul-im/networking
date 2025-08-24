import { apiErrorHandler } from "@/api/error";
import { user_forgot } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { UserForgotSchemaType } from "@/schemas/user.schema";

const func = async (data: UserForgotSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(user_forgot, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUserForgotMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["user_forgot"],
    mutationFn: (data: UserForgotSchemaType) => func(data, router),
  });
};
