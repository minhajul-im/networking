import { get_distributor_users } from "@/api/routes";
import { getFilterableUrl } from "@/helper/helper";
import { fetchClient } from "@/lib/fetch-client";
import { queryOptions } from "@/lib/query-client";
import { ApiResponseWithArray } from "@/types/api.response.type";
import { DistributorType } from "@/types/distributor.type";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const useGetUserDistributor = () => {
  const router = useRouter();

  const [filter, setFilter] = useState("");

  const url = getFilterableUrl(get_distributor_users, { type: filter });

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const { data, isLoading, error } = useQuery<
    ApiResponseWithArray<DistributorType>
  >({
    queryKey: ["get_distributor_users", filter],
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

  return { isLoading: isInitialLoad || isLoading, data: data?.data, setFilter };
};
