import { apiErrorHandler } from "@/api/error";
import { get_address } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const func = async (router: AppRouterInstance) => {
  try {
    const response = await axiosClient.get(`${get_address}/user`);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useGetUserAddressMutation = (token: string) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["user_address"],
    queryFn: () => func(router),
    enabled: !!token,
  });
};
