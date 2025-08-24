import { apiErrorHandler } from "@/api/error";
import { config_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { SiteUtilitySchemaType } from "@/schemas/settings.schema";
import { SettingsType } from "@/types/settings.type";

const func = async (data: SiteUtilitySchemaType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.patch(config_update, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateConfigMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["config_update"],
    mutationFn: (data: SiteUtilitySchemaType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<SettingsType>) => {
      if (res.status) {
        revalidateQueryFn("get_config");
        revalidateQueryFn("guest_config");
      }
    },
  });
};
