import type { Metadata } from "next";

import { ServerError } from "@/components/error/server-error";
import { FRONT_STORE_NAME } from "@/constant";
import { getTranslations } from "next-intl/server";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("SEO");

  return {
    title: `${t("server.title")} - ${FRONT_STORE_NAME}`,
    description: t("server.description"),
    icons: {
      icon: "/favicon.png",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      title: `${t("server.title")} - ${FRONT_STORE_NAME}`,
      description: t("server.description"),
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
};

export default function ServerErrorPage() {
  return <ServerError />;
}
