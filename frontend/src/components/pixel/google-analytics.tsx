"use client";

import Script from "next/script";
import { useCallback, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useConfig } from "@/layouts/front-store/provider/config";

export const GoogleAnalyticsTracker: React.FC = () => {
  const { config } = useConfig();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const GA_TRACKING_ID = useCallback(
    () => config?.googleAnalyticsId || "G-T9MX9S2350",
    [config]
  );

  useEffect(() => {
    if (window.gtag) {
      window.gtag("config", GA_TRACKING_ID(), {
        page_path:
          pathname + (searchParams.toString() ? `?${searchParams}` : ""),
      });
    }
  }, [pathname, searchParams, GA_TRACKING_ID]);

  return (
    <>
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID()}`}
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_TRACKING_ID()}');
        `}
      </Script>
    </>
  );
};
