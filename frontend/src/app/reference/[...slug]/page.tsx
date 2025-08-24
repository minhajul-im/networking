import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { ReferencePage } from "@/modules/front-store/reference";
import { contents_reference } from "@/api/routes";
import { getQueryClient } from "@/lib/query-client";
import { fetchClient } from "@/lib/fetch-client";
import { ContentResponseType } from "@/types/content.type";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { FRONT_STORE_NAME } from "@/constant";
import { getSiteConfig } from "@/layouts/front-store/provider/root";
import { getTranslations } from "next-intl/server";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { slug } = await params;
    const query = slug?.[0];

    const url = `${contents_reference}/${query}`;
    const { data } = await fetchClient<ContentResponseType>(url);

    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${data?.metaTitle} - ${siteName}`,
      description: data?.metaDescription,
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
        title: `${data?.metaTitle} - ${siteName}`,
        description: data?.metaDescription,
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

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const query = slug?.[0];

  const queryClient = getQueryClient();
  const url = `${contents_reference}/${query}`;

  await queryClient.prefetchQuery({
    queryKey: ["contents_reference", query],
    queryFn: () => fetchClient<ContentResponseType>(url),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <ReferencePage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
