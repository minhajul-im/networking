"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { SiteUtility } from "./site-utility";
import { useGetConfigMutation } from "@/api/hooks/settings/use-get-config.mutation";
import { Loading } from "@/components/common/loading";
import { NoDataFound } from "@/components/common/no-data-found";
import { SiteLogo } from "./site-logo";
import { PromotionalBanner } from "./promotional";
import { DeliveryPrice } from "./delivery-price";
import { FooterTab } from "./footer";
import { SocialSettings } from "./social";
import { FrontStore } from "./front-store";

export const SettingsPage = () => {
  const { data, isLoading } = useGetConfigMutation();

  return (
    <section>
      <div className="flex flex-col justify-start items-start gap-1 mb-6">
        <h1 className="text-2xl  font-semibold">Site Settings</h1>
        <p className="text-muted-foreground">
          Here is your site utilities, you can update!
        </p>
      </div>
      <Card>
        <Tabs defaultValue="site-utility">
          <div className="grid lg:grid-cols-12 grid-cols-1 gap-6">
            <div className="lg:col-span-3 col-span-full">
              <TabsList className="flex flex-col h-auto gap-4 p-3">
                <TabsTrigger value="site-utility">
                  Site Configuration
                </TabsTrigger>
                <TabsTrigger value="site-logo">Site Logo</TabsTrigger>
                <TabsTrigger value="promotional">
                  Promotional Banners
                </TabsTrigger>
                <TabsTrigger value="delivery-price">Delivery Price</TabsTrigger>
                <TabsTrigger value="footer">Footer Utility</TabsTrigger>
                <TabsTrigger value="social">Social Settings</TabsTrigger>
                <TabsTrigger value="front-store">
                  Front Store Configuration
                </TabsTrigger>
              </TabsList>
            </div>
            <div className="lg:col-span-9 col-span-full">
              {isLoading ? (
                <Loading />
              ) : data && data?.data ? (
                <>
                  <TabsContent value="site-utility">
                    <SiteUtility siteUtility={data?.data} />
                  </TabsContent>
                  <TabsContent value="site-logo">
                    <SiteLogo siteUtility={data?.data} />
                  </TabsContent>
                  <TabsContent value="promotional">
                    <PromotionalBanner siteUtility={data?.data} />
                  </TabsContent>
                  <TabsContent value="delivery-price">
                    <DeliveryPrice siteUtility={data?.data} />
                  </TabsContent>
                  <TabsContent value="footer">
                    <FooterTab siteUtility={data?.data} />
                  </TabsContent>
                  <TabsContent value="social">
                    <SocialSettings siteUtility={data?.data} />
                  </TabsContent>
                  <TabsContent value="front-store">
                    <FrontStore siteUtility={data?.data} />
                  </TabsContent>
                </>
              ) : (
                <NoDataFound />
              )}
            </div>
          </div>
        </Tabs>
      </Card>
    </section>
  );
};
