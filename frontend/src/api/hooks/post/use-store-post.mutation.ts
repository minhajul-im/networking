import { apiErrorHandler } from "@/api/error";
import { post_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (data: FormData, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(post_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStorePostMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["post_store"],
    mutationFn: (data: FormData) => func(data, router),
  });
};
