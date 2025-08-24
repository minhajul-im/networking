"use client";

import React from "react";
import { BannerSection } from "./banner";
import { VideoSection } from "./video";
import { SampleForHome } from "./sample";
import { useGetHome } from "@/controllers/user-home.controller";
import { ProductSection } from "./product";
import { FaqSection } from "./faqs";
import { BlogSection } from "./blog";

export const HomePage = () => {
  const { isLoading, data } = useGetHome();

  return (
    <>
      <BannerSection isLoading={isLoading} slides={data?.banners} />
      <VideoSection isLoading={isLoading} brands={data?.brands} />
      <ProductSection isLoading={isLoading} products={data?.products} />
      <SampleForHome isLoading={isLoading} samples={data?.samples} />
      <BlogSection isLoading={isLoading} blogs={data?.posts} />

      <FaqSection />
    </>
  );
};
