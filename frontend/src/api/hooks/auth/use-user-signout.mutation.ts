import { apiErrorHandler } from "@/api/error";
import { user_signout } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (router: AppRouterInstance) => {
  try {
    const response = await axiosClient.get(user_signout);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUserSignoutMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["user_signout"],
    mutationFn: () => func(router),
  });
};
