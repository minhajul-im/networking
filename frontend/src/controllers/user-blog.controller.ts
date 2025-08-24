import { get_all_blog } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { queryOptions } from "@/lib/query-client";
import { ApiResponseWithArray } from "@/types/api.response.type";
import { BlogDetailsTypeResponse, BlogType } from "@/types/post.type";
import { useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const useGetBlogs = () => {
  const router = useRouter();

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const { data, isLoading, error } = useQuery<ApiResponseWithArray<BlogType>>({
    queryKey: ["get_all_blog"],
    queryFn: () => fetchClient(get_all_blog),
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

export const useGetBlogById = () => {
  const router = useRouter();
  const params = useParams();

  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const url = `${get_all_blog}/${params.id}`;

  const { data, isLoading, error } = useQuery<BlogDetailsTypeResponse>({
    queryKey: ["get_all_blog", params.id],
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
