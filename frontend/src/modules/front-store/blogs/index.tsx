"use client";

import React from "react";
import { BlogCard } from "@/components/blog-card";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { NoDataFound } from "@/components/common/no-data-found";
import { SectionTitle } from "@/components/common/section-title";
import { useGetBlogs } from "@/controllers/user-blog.controller";
import { BlogsShimmer } from "@/shimmers/blog";
import { useTranslations } from "next-intl";

export const BlogsPage = () => {
  const t = useTranslations("Blog");
  const { data: blogs, isLoading } = useGetBlogs();

  return (
    <section className="mb-20 mt-10 md:mt-16">
      {isLoading ? (
        <BlogsShimmer length={12} />
      ) : (
        <>
          <SectionTitle title={t("our_latest_blogs")} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-4 sm:mx-0">
            {blogs && blogs?.length > 0 ? (
              blogs?.map((blog, i: number) => (
                <AnimationWrapper
                  key={blog.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}>
                  <BlogCard key={blog.id} blog={blog} />
                </AnimationWrapper>
              ))
            ) : (
              <div className="col-span-2">
                <NoDataFound
                  title="No blog found"
                  description="Will be updated soon"
                />
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};
