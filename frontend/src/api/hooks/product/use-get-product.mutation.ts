import { apiErrorHandler } from "@/api/error";
import { get_products } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (router: AppRouterInstance) => {
  try {
    const response = await axiosClient.get(get_products);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useGetProductMutation = () => {
  const router = useRouter();

  return useQuery({
    queryKey: ["get_products"],
    queryFn: () => func(router),
  });
};
