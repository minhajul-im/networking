import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { getQueryClient } from "@/lib/query-client";
import { fetchClient } from "@/lib/fetch-client";
import { get_all_blog } from "@/api/routes";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { ApiResponseWithArray } from "@/types/api.response.type";
import { PostType } from "@/types/post.type";
import { BlogsPage } from "@/modules/front-store/blogs";
import { FRONT_STORE_NAME } from "@/constant";
import { getSiteConfig } from "@/layouts/front-store/provider/root";
import { getTranslations } from "next-intl/server";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${t("blog.title")} - ${siteName}`,
      description: t("blog.description"),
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
        title: `${t("blog.title")} - ${siteName}`,
        description: t("blog.description"),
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
      title: `${FRONT_STORE_NAME} - ${t("blog.title")}`,
      description: t("blog.description"),
      icons: {
        icon: "/favicon.png",
        apple: "/apple-touch-icon.png",
      },
      openGraph: {
        title: `${FRONT_STORE_NAME} - ${t("blog.title")}`,
        description: t("blog.description"),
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
    queryKey: ["get_all_blog"],
    queryFn: () => fetchClient<ApiResponseWithArray<PostType>>(get_all_blog),
  });

  return (
    <FrontStoreDashboard>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <BlogsPage />
      </HydrationBoundary>
    </FrontStoreDashboard>
  );
}
