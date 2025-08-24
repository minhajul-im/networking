import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { ProductPage } from "@/modules/front-store/product";
import { getQueryClient } from "@/lib/query-client";
import { ProductTypeWithIdResponse } from "@/types/product.type";
import { get_products } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { FRONT_STORE_NAME } from "@/constant";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/layouts/front-store/provider/root";

interface Props {
  params: Promise<{ id: string; slug: string }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { id } = await params;
    const url = `${get_products}/${id}`;

    const response = await fetchClient<ProductTypeWithIdResponse>(url);

    const { product } = response?.data;

    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${product?.metaTitle || product?.title} - ${siteName}`,
      description: product?.metaDescription || product?.description,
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
        title: `${product?.metaTitle || product?.title} - ${siteName}`,
        description: product?.metaDescription || product?.description,
        url: "/",
        siteName: siteName,
        type: "website",
        images: [
          {
            url: product?.images?.length
              ? product?.images?.[0]
              : (siteLogo as string),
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

export default async function Page({ params }: Props) {
  const { id } = await params;

  const queryClient = getQueryClient();
  const url = `${get_products}/${id}`;

  await queryClient.prefetchQuery({
    queryKey: ["get_products_home", id],
    queryFn: () => fetchClient<ProductTypeWithIdResponse>(url),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ProductPage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
