declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

type Props = {
  value: string;
  currency: string;
};

export const facebookEventTrack = (
  eventName: string,
  data?: Record<string, string | number | Props>
) => {
  import("react-facebook-pixel")
    .then((module) => module.default)
    .then((ReactPixel) => {
      ReactPixel.track(eventName, data);
    });
};

export const googleEventTrack = (
  eventName: string,
  data?: Record<string, string | number | Props>
) => {
  if (window.gtag) {
    window.gtag("event", eventName, data);
  }
};

export const googleAnalytics = (
  eventName: string,
  googleAdsConversionId: string,
  data?: Record<string, string | number | Props>
) => {
  if (window.gtag) {
    window.gtag("event", eventName, {
      send_to: googleAdsConversionId,
      ...data,
    });
  }
};
