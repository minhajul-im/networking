import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { getQueryClient } from "@/lib/query-client";
import { get_samples } from "@/api/routes";
import { fetchClient } from "@/lib/fetch-client";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ApiResponseWithSample } from "@/types/sample.type";
import { SamplePage } from "@/modules/front-store/sample";
import { getTranslations } from "next-intl/server";
import { FRONT_STORE_NAME } from "@/constant";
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

    const url = `${get_samples}/${id}`;
    const response = await fetchClient<ApiResponseWithSample>(url);
    const { sample } = response?.data;

    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${sample?.metaTitle || sample?.title} - ${siteName}`,
      description: sample?.metaDescription || sample?.description,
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
        title: `${sample?.metaTitle || sample?.title} - ${siteName}`,
        description: sample?.metaDescription || sample?.description,
        url: "/",
        siteName: siteName,
        type: "website",
        images: [
          {
            url: sample?.images?.length
              ? sample?.images?.[0]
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
  const url = `${get_samples}/${id}`;

  await queryClient.prefetchQuery({
    queryKey: ["samples", id],
    queryFn: () => fetchClient<ApiResponseWithSample>(url),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <SamplePage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
