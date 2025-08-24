"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { useTranslations } from "next-intl";
import { FRONT_STORE_NAME } from "@/constant";
import { useRouter } from "next/navigation";

interface ErrorCause {
  code: string;
}

interface Props {
  error: Error;
  reset: () => void;
}
export default function ErrorPage({ error, reset }: Props) {
  const t = useTranslations("SEO");

  const router = useRouter();

  useEffect(() => {
    if (
      error?.message.includes("fetch failed") ||
      (error?.cause as ErrorCause)?.code === "ECONNREFUSED"
    ) {
      router.push("/server-error");
    }
  }, [error, router]);

  useEffect(() => {
    document.title = `${t("error.title")} - ${FRONT_STORE_NAME}`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "meta_description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", t("error.description"));

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement("meta");
      metaKeywords.setAttribute("name", "keywords");
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute("content", t("home.keywords"));
    let favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.setAttribute("rel", "icon");
      document.head.appendChild(favicon);
    }
    favicon.setAttribute("href", "/favicon.png");
  }, [t]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.5,
            type: "spring",
            stiffness: 200,
          }}
          className="mb-8">
          <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t("error.title")}
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            {`We encountered an unexpected error. Don't worry, our team has been
            notified and we're working on it.`}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={reset}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105">
            <RefreshCw className="w-4 h-4" />
            {t("error.try_again")}
          </Button>
          <Button
            variant="outline"
            onClick={() => (window.location.href = "/")}
            className="flex items-center gap-2 border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105">
            <Home className="w-4 h-4" />
            {t("error.go_home")}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 text-sm text-gray-500">
          {t("error.error_message")}: {error?.message || "Unknown"}
        </motion.div>
      </motion.div>
    </div>
  );
}
