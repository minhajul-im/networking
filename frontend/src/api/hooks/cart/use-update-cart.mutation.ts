import { apiErrorHandler } from "@/api/error";
import { cart_update } from "@/api/routes";
import { axiosClient } from "@/lib/axios-client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { revalidateQueryFn } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { CartType } from "@/types/cart.type";
import { UpdateCartType } from "@/schemas/cart.schema";

const func = async (
  data: UpdateCartType,
  id: number,
  router: AppRouterInstance
) => {
  try {
    const url = `${cart_update}/${id}`;
    const response = await axiosClient.patch(url, data);
    return response.data;
  } catch (error: unknown) {
    return apiErrorHandler(error, router);
  }
};

export const useUpdateCartMutation = () => {
  const router = useRouter();

  return useMutation({
    mutationKey: ["cart_update"],
    mutationFn: ({ data, id }: { data: UpdateCartType; id: number }) =>
      func(data, id, router),
    onSuccess: (res: ApiResponseWithObject<CartType>) => {
      if (res.status) {
        revalidateQueryFn("get_cart");
      }
    },
  });
};
