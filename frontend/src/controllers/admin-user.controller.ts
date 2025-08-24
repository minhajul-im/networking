import { useState } from "react";
import { UserFilterType } from "@/schemas/user.schema";
import { useGetUsersMutation } from "@/api/hooks/user/use-get-users.mutation";

export const useGetUsers = () => {
  const pages = { page: 1, perPage: 20 };
  const [filters, setFilters] = useState<UserFilterType>(pages);
  const { data, isLoading } = useGetUsersMutation(filters);

  const onSearch = (contact?: string) => {
    if (!contact && !filters.page && !filters.perPage) return;
    setFilters((prev: UserFilterType) => ({
      ...prev,
      contact: contact?.trim() || undefined,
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
    users: data?.data?.users,
    pagination: data?.data?.pagination,
    onReset,
    onSearch,
    onNextPage,
    onPrevPage,
  };
};
