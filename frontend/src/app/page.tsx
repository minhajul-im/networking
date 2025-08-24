import React from "react";
import type { Metadata } from "next";
import { HomePage } from "@/modules/front-store/home";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { getQueryClient } from "@/lib/query-client";
import { fetchClient } from "@/lib/fetch-client";
import { ApiResponseSuccess } from "@/types/api.response.type";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { get_home } from "@/api/routes";
import { FRONT_STORE_NAME } from "@/constant";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/layouts/front-store/provider/root";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${t("home.title")} - ${siteName}`,
      description: t("home.description"),
      metadataBase: new URL((siteUrl as string) || "/"),
      keywords: t("home.keywords").split(", "),
      alternates: {
        canonical: "/",
        languages: {
          "en-US": "/en-US",
          "bn-BD ": "/bn-BD",
        },
      },
      icons: {
        icon: favIcon,
        apple: favIcon,
      },
      openGraph: {
        title: `${t("home.title")} - ${siteName}`,
        description: t("home.description"),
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
      title: `${FRONT_STORE_NAME} - ${t("home.title")}`,
      description: t("home.description"),
      icons: {
        icon: "/favicon.png",
        apple: "/apple-touch-icon.png",
      },
      openGraph: {
        title: `${FRONT_STORE_NAME} - ${t("home.title")}`,
        description: t("home.description"),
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
    queryKey: ["get_home"],
    queryFn: () => fetchClient<ApiResponseSuccess>(get_home),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <HomePage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
