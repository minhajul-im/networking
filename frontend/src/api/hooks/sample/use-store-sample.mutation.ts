import { apiErrorHandler } from "@/api/error";
import { samples_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (data: FormData, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(samples_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreSampleMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["samples_store"],
    mutationFn: (data: FormData) => func(data, router),
  });
};
