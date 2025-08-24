import React from "react";
import type { Metadata } from "next";
import { FrontStoreDashboard } from "@/layouts/front-store";
import { FRONT_STORE_NAME } from "@/constant";
import { getTranslations } from "next-intl/server";
import { getSiteConfig } from "@/layouts/front-store/provider/root";
import { ContactPage } from "@/modules/front-store/contact";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  try {
    const { siteLogo, siteName, siteUrl, favIcon } = await getSiteConfig();

    return {
      title: `${t("contact.title")} - ${siteName}`,
      description: t("contact.description"),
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
        title: `${t("contact.title")} - ${siteName}`,
        description: t("contact.description"),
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
      title: `${FRONT_STORE_NAME} - ${t("contact.title")}`,
      description: t("contact.description"),
      icons: {
        icon: "/favicon.png",
        apple: "/apple-touch-icon.png",
      },
      openGraph: {
        title: `${FRONT_STORE_NAME} - ${t("contact.title")}`,
        description: t("contact.description"),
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
  return (
    <FrontStoreDashboard>
      <ContactPage />
    </FrontStoreDashboard>
  );
}
