import { apiErrorHandler } from "@/api/error";
import { get_sample_cart } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (router: AppRouterInstance) => {
  try {
    const response = await axiosClient.get(get_sample_cart);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useGetSampleCartMutation = (token: string) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["get_sample_cart"],
    queryFn: () => func(router),
    enabled: !!token,
  });
};
