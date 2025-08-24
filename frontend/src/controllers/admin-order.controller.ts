import { ApiResponseSuccess } from "@/types/api.response.type";
import toast from "react-hot-toast";
import { useDeleteOrderMutation } from "@/api/hooks/order/use-delete-order.mutation";
import { useStatusOrderMutation } from "@/api/hooks/order/use-status-order.mutation";
import {
  OrderFilterType,
  OrderUpdateSchema,
  OrderUpdateType,
} from "@/schemas/order.schema";
import { useState } from "react";
import { useGetOrderMutation } from "@/api/hooks/order/use-get-order.mutation";

export const useGetOrders = () => {
  const pages = { page: 1, perPage: 20 };
  const [filters, setFilters] = useState<OrderFilterType>(pages);
  const { data, isLoading } = useGetOrderMutation(filters);

  const onSearch = (date?: Date, text?: string) => {
    if (!date && !text && !filters.page && !filters.perPage) return;
    setFilters((prev: OrderFilterType) => ({
      ...prev,
      date: date ? date.toISOString() : undefined,
      text: text?.trim() || undefined,
      page: 1,
    }));
  };

  const onReset = () => {
    setFilters(pages);
  };

  const onNextPage = () => {
    if (data?.pagination?.page >= data?.pagination?.totalPages) return;
    setFilters((prev) => ({
      ...prev,
      page: (prev.page || 1) + 1,
    }));
  };

  const onPrevPage = () => {
    if ((filters.page || 1) <= 1) return;
    setFilters((prev) => ({
      ...prev,
      page: (prev.page || 1) - 1,
    }));
  };

  return {
    isLoading,
    orders: data?.data?.orders,
    pagination: data?.data?.pagination,
    onReset,
    onSearch,
    onNextPage,
    onPrevPage,
  };
};
export const useAdminStatusOrder = () => {
  const { mutate, isPending } = useStatusOrderMutation();

  const onSubmitFn = (id: number, orderData: OrderUpdateType) => {
    const data = OrderUpdateSchema.parse(orderData);

    mutate(
      { id, data },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            toast.success(res.message);
          }
        },
      }
    );
  };

  return {
    isPending,
    onSubmitFn,
  };
};

export const useDeleteOrder = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteOrderMutation();

  const onDeleteFn = (id: number) => {
    mutate(
      { id },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
          }
        },
      }
    );
  };

  return { isPending, onDeleteFn };
};
