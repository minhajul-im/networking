"use client";

import { useCallback, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";
import { useConfig } from "@/layouts/front-store/provider/config";

const GoogleAdsTracker = () => {
  const { config } = useConfig();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const ADS_CONVERSION_ID = useCallback(
    () => config?.googleAdsId || "AW-123456789",
    [config]
  );

  useEffect(() => {
    if (window.gtag) {
      window.gtag("config", ADS_CONVERSION_ID());
    }
  }, [pathname, searchParams, ADS_CONVERSION_ID]);

  return (
    <>
      <Script
        id="google-ads"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${ADS_CONVERSION_ID()}`}
      />
      <Script id="google-ads-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${ADS_CONVERSION_ID()}');
        `}
      </Script>
    </>
  );
};

export default GoogleAdsTracker;
