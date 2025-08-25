import { apiErrorHandler } from "@/api/error";
import { admin_profile_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { AdminUpdateSchemaType } from "@/schemas/admin.schema";
import { AdminAuthData } from "@/types/admin.type";

const func = async (data: AdminUpdateSchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.patch(admin_profile_update, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateAdminProfileMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["admin_profile_update"],
    mutationFn: (data: AdminUpdateSchemaType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<AdminAuthData>) => {
      if (res.status) {
        revalidateQueryFn("admin_profile");
      }
    },
  });
};
