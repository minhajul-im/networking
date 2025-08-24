import { apiErrorHandler } from "@/api/error";
import { address_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { CreateAddressType } from "@/schemas/address.schema";
import { AddressResType } from "@/types/address.type";

const func = async (
  data: CreateAddressType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${address_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateAddressMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["address_update"],
    mutationFn: ({ data, id }: { data: CreateAddressType; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<AddressResType>) => {
      if (res.status) {
        revalidateQueryFn("get_address");
        revalidateQueryFn("user_address");
      }
    },
  });
};
