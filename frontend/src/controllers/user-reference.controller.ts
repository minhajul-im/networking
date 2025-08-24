import { contents_reference } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ContentResponseType } from "@/types/content.type";
import { queryOptions } from "@/lib/query-client";
import { useEffect, useState } from "react";

export const useGetReferenceContent = () => {
  const router = useRouter();
  const { slug } = useParams();

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const query = slug?.[0];

  const url = `${contents_reference}/${query}`;

  const { data, isLoading, error } = useQuery<ContentResponseType>({
    queryKey: ["contents_reference", query],
    queryFn: () => fetchClient<ContentResponseType>(url),
    ...queryOptions,
  });

  if (error) {
    toast.error(error.message);
    router.push("/server-error");
  }
  useEffect(() => {
    if (data && data?.data) setIsInitialLoad(false);
  }, [data]);

  useEffect(() => {
    if (data || error || !isLoading) {
      setIsInitialLoad(false);
    }
  }, [data, isLoading, error]);

  return { isLoading: isInitialLoad || isLoading, data: data?.data };
};
