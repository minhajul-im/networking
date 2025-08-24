import React, { ReactNode } from "react";
import { FrontStoreHeader } from "./header";
import { FrontStoreFooter } from "./footer";
import { AuthProvider } from "./provider/auth";
import { FrontStoreProvider } from "./provider/root";
import GoogleAdsTracker from "@/components/pixel/google-ads";
import { FacebookAdsTracker } from "@/components/pixel/facebook-ads";
import { GoogleAnalyticsTracker } from "@/components/pixel/google-analytics";

export const FrontStoreDashboard = ({ children }: { children: ReactNode }) => {
  return (
    <AuthProvider>
      <FrontStoreProvider>
        <GoogleAdsTracker />
        <FacebookAdsTracker />
        <GoogleAnalyticsTracker />
        <FrontStoreHeader />
        <main className="container mx-auto">{children}</main>
        <FrontStoreFooter />
      </FrontStoreProvider>
    </AuthProvider>
  );
};
