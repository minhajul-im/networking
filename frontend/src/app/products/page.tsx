import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { ProductsPage } from "@/modules/front-store/products";
import { getQueryClient } from "@/lib/query-client";
import { fetchClient } from "@/lib/fetch-client";
import { get_products_home } from "@/api/routes";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ApiResponseWithArray } from "@/types/api.response.type";
import { ProductWithTitleType } from "@/types/home.type";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/layouts/front-store/provider/root";
import { FRONT_STORE_NAME } from "@/constant";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${t("product.title")} - ${siteName}`,
      description: t("product.description"),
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
        title: `${t("product.title")} - ${siteName}`,
        description: t("product.description"),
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
      title: `${FRONT_STORE_NAME} - ${t("product.title")}`,
      description: t("product.description"),
      icons: {
        icon: "/favicon.png",
        apple: "/apple-touch-icon.png",
      },
      openGraph: {
        title: `${FRONT_STORE_NAME} - ${t("product.title")}`,
        description: t("product.description"),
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
    queryKey: ["get_products_home", ""],
    queryFn: () =>
      fetchClient<ApiResponseWithArray<ProductWithTitleType>>(
        get_products_home
      ),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductsPage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
