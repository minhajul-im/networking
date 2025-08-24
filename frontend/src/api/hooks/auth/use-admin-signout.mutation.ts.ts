import { apiErrorHandler } from "@/api/error";
import { admin_signout } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (router: AppRouterInstance) => {
  try {
    const response = await axiosClient.get(admin_signout);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useAdminSignoutMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["admin_signout"],
    mutationFn: () => func(router),
  });
};
