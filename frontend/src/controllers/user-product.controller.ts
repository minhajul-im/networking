import { get_products, get_products_home } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { ProductTypeWithIdResponse } from "@/types/product.type";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { ApiResponseWithArray } from "@/types/api.response.type";
import toast from "react-hot-toast";
import { ProductWithTitleType } from "@/types/home.type";
import { useEffect, useState } from "react";
import { getFilterableUrl } from "@/helper/helper";
import { useDebounce } from "@/hooks/use-debounce";
import { queryOptions } from "@/lib/query-client";

export const useGetProducts = () => {
  const router = useRouter();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const [filter, setFilter] = useState({ search: "" });

  const debouncedSearch = useDebounce(filter.search, 500);

  const url = getFilterableUrl(get_products_home, { search: debouncedSearch });

  const { data, isLoading, error } = useQuery<
    ApiResponseWithArray<ProductWithTitleType>
  >({
    queryKey: ["get_products_home", debouncedSearch || ""],
    queryFn: () => fetchClient(url),
    ...queryOptions,
  });

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter((prev) => ({ ...prev, search: e.target.value }));
  };

  if (error) {
    toast.error(error.message);
    router.push("/server-error");
  }

  useEffect(() => {
    if (data && data?.data) setIsInitialLoad(false);
  }, [data]);

  return {
    isLoading: isInitialLoad || isLoading,
    data: data?.data,
    onSearch,
    filter,
  };
};

export const useGetProductById = () => {
  const router = useRouter();
  const params = useParams();

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const url = `${get_products}/${params.id}`;

  const { data, isLoading, error } = useQuery<ProductTypeWithIdResponse>({
    queryKey: ["get_products_home", params.id],
    queryFn: () => fetchClient(url),
    ...queryOptions,
  });

  if (error) {
    toast.error(error.message);
    router.push("/server-error");
  }

  useEffect(() => {
    if (data && data?.data) setIsInitialLoad(false);
  }, [data]);

  return { isLoading: isInitialLoad || isLoading, data: data?.data };
};
