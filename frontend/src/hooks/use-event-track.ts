import {
  facebookEventTrack,
  googleAnalytics,
  googleEventTrack,
} from "@/components/pixel/utils";
import { useConfig } from "@/layouts/front-store/provider/config";
import { useCallback } from "react";

export const useEventTrack = () => {
  const { config } = useConfig();

  const GA_TRACKING_ID = useCallback(
    () => config?.googleAnalyticsId || "G-T9MX9S2350",
    [config]
  );

  const onTrackEvent = (price: number | string) => {
    const data = { value: price, currency: "BDT" };
    googleEventTrack("AddToCart", data);
    facebookEventTrack("AddToCart", data);
    googleAnalytics("AddToCart", GA_TRACKING_ID(), data);
  };

  return { onTrackEvent };
};
