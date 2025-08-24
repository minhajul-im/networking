import { apiErrorHandler } from "@/api/error";
import { user_signup } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { UserSignUpSchemaType } from "@/schemas/user.schema";

const func = async (data: UserSignUpSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(user_signup, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUserSignupMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["user_signup"],
    mutationFn: (data: UserSignUpSchemaType) => func(data, router),
  });
};
