import { isServer, QueryClient } from "@tanstack/react-query";

export const queryOptions = {
  staleTime: 30 * 60 * 1000,
  gcTime: 24 * 60 * 60 * 1000,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  refetchOnMount: false,
};

const makeQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        ...queryOptions,
      },
    },
  });
};

let browserQueryClient: QueryClient | undefined = undefined;

export const getQueryClient = () => {
  if (isServer) {
    return makeQueryClient();
  } else {
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
};

export const revalidateQueryFn = (queryKey: string) => {
  const queryClient = getQueryClient();
  queryClient.invalidateQueries({ queryKey: [queryKey] });
};
