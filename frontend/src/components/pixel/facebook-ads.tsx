"use client";

import Script from "next/script";
import { useCallback, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useConfig } from "@/layouts/front-store/provider/config";

export const FacebookAdsTracker = () => {
  const { config } = useConfig();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const FB_PIXEL_ID = useCallback(
    () => config?.facebookAdsId || "1266146031312053",
    [config]
  );

  useEffect(() => {
    import("react-facebook-pixel")
      .then((module) => module.default)
      .then((ReactPixel) => {
        ReactPixel.init(FB_PIXEL_ID());
        ReactPixel.pageView();
      });
  }, [pathname, searchParams, FB_PIXEL_ID]);

  return (
    <>
      <Script id="facebook-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${FB_PIXEL_ID()}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID()}&ev=PageView&noscript=1`}
          alt="facebook pixel no script image"
        />
      </noscript>
    </>
  );
};
