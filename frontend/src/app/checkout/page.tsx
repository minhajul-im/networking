import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { CheckoutPage } from "@/modules/front-store/checkout";
import { FRONT_STORE_NAME } from "@/constant";
import { getSiteConfig } from "@/layouts/front-store/provider/root";
import { getTranslations } from "next-intl/server";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${t("checkout.title")} - ${siteName}`,
      description: t("checkout.description"),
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
        title: `${t("checkout.title")} - ${siteName}`,
        description: t("checkout.description"),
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
      title: `${FRONT_STORE_NAME} - ${t("checkout.title")}`,
      description: t("checkout.description"),
      icons: {
        icon: "/favicon.png",
        apple: "/apple-touch-icon.png",
      },
      openGraph: {
        title: `${FRONT_STORE_NAME} - ${t("checkout.title")}`,
        description: t("checkout.description"),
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

export default function Page() {
  return (
    <FrontStoreDashboard>
      <CheckoutPage />
    </FrontStoreDashboard>
  );
}
