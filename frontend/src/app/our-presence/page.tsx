import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { FRONT_STORE_NAME } from "@/constant";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/layouts/front-store/provider/root";
import { OurPresencePage } from "@/modules/front-store/presence";
import { get_distributor_users } from "@/api/routes";
import { getQueryClient } from "@/lib/query-client";
import { fetchClient } from "@/lib/fetch-client";
import { ApiResponseWithArray } from "@/types/api.response.type";
import { DistributorType } from "@/types/distributor.type";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${t("our_presence.title")} - ${siteName}`,
      description: t("our_presence.description"),
      metadataBase: new URL((siteUrl as string) || "/"),
      keywords: t("home.keywords").split(", "),
      alternates: {
        canonical: "/",
      },
      icons: {
        icon: favIcon,
        apple: favIcon,
      },
      openGraph: {
        title: `${t("our_presence.title")} - ${siteName}`,
        description: t("our_presence.description"),
        url: "/",
        siteName: siteName,
        type: "website",
        images: [
          {
            url: siteLogo as string,
            width: 1200,
            height: 630,
            alt: `${siteName} Logo`,
          },
        ],
      },
    };
  } catch {
    return {
      title: `${FRONT_STORE_NAME} - ${t("our_presence.title")}`,
      description: t("our_presence.description"),
      icons: {
        icon: "/favicon.png",
        apple: "/apple-touch-icon.png",
      },
      openGraph: {
        title: `${FRONT_STORE_NAME} - ${t("our_presence.title")}`,
        description: t("our_presence.description"),
        images: [
          {
            url: "/placeholder.svg",
            width: 1200,
            height: 630,
            alt: `${FRONT_STORE_NAME} Logo`,
          },
        ],
      },
    };
  }
};

export default async function Page() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["get_distributor_users", ""],
    queryFn: () =>
      fetchClient<ApiResponseWithArray<DistributorType>>(get_distributor_users),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <OurPresencePage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
