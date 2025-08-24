import { apiErrorHandler } from "@/api/error";
import { address_store } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { CreateAddressType } from "@/schemas/address.schema";
import { AddressResType } from "@/types/address.type";

const func = async (data: CreateAddressType, router: AppRouterInstance) => {
  try {
    const response = await axiosClient.post(address_store, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useStoreAddressMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["address_store"],
    mutationFn: (data: CreateAddressType) => func(data, router),
    onSuccess: (res: ApiResponseWithObject<AddressResType>) => {
      if (res.status) {
        if (res?.data?.token) {
          revalidateQueryFn("user_profile");
        }
        revalidateQueryFn("user_address");
      }
    },
  });
};
