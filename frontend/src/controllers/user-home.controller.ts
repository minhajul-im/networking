import { get_home } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { queryOptions } from "@/lib/query-client";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { HomeType } from "@/types/home.type";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const useGetHome = () => {
  const router = useRouter();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const { data, isLoading, error } = useQuery<ApiResponseWithObject<HomeType>>({
    queryKey: ["get_home"],
    queryFn: () => fetchClient(get_home),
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
