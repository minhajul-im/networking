import { guest_config } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { InitialConfigType } from "@/types/settings.type";
import { ConfigProvider } from "./config";
import { DOMAIN_NAME, FRONT_STORE_NAME } from "@/constant";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query-client";

interface Props {
  children: React.ReactNode;
}

export const FrontStoreProvider = async ({ children }: Props) => {
  const queryClient = getQueryClient();

  const config = await getConfigWithCache();

  queryClient.setQueryData(["guest_config"], config);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ConfigProvider>{children}</ConfigProvider>
    </HydrationBoundary>
  );
};

export const getSiteConfig = async () => {
  const res = await getConfigWithCache();

  const { config } = res?.data;
  return {
    siteName: config?.siteName || FRONT_STORE_NAME,
    siteUrl: config?.siteUrl || DOMAIN_NAME,
    siteLogo: config?.siteLogo || "/logo.png",
    favIcon: config?.favIcon || "/favicon.png",
  };
};

export const getConfigWithCache = async (): Promise<InitialConfigType> => {
  const result = await fetchClient<InitialConfigType>(guest_config, {
    next: { revalidate: 60 },
  });
  return result;
};
