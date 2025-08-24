import { apiErrorHandler } from "@/api/error";
import { admin_profile } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (router: AppRouterInstance) => {
  try {
    const response = await axiosClient.get(admin_profile);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useAdminProfileMutation = (token?: string) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["admin_profile"],
    queryFn: () => func(router),
    enabled: !!token,
  });
};
