"use client";

import { RenderTextEditor } from "@/components/tiptap/render";
import { Button } from "@/components/ui/button";
import { useGetBlogById } from "@/controllers/user-blog.controller";
import { BlogInfoShimmer } from "@/shimmers/blog-info";
import { format } from "date-fns";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { RelatedBlogs } from "./related";
import { checkIsEmptyObj, slugify } from "@/helper/helper";
import { NoDataFound } from "@/components/common/no-data-found";
import { useTranslations } from "next-intl";
import { Social } from "./social";

export const BlogPage = () => {
  const t = useTranslations("Blog");
  const { data, isLoading } = useGetBlogById();

  return (
    <section className="min-h-screen">
      <div className="container mx-auto px-4 py-4">
        <Link href="/blogs">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            {t("back_to_blogs")}
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <BlogInfoShimmer />
      ) : data && checkIsEmptyObj(data) ? (
        <section className="mb-16 md:mb-20">
          <div className="aspect-[16/10] md:aspect-[16/5] relative overflow-hidden">
            <Image
              fill
              src={data?.blog?.image || "/placeholder.svg"}
              alt={data?.blog?.title || "Blog Image"}
              className="absolute w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="container mx-auto py-8 max-w-5xl">
            <article className="bg-white rounded-0 shadow-none sm:rounded sm:shadow-lg -mt-0 sm:-mt-20 relative z-10">
              <div className="p-4 sm:p-6 md:p-8">
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  {data?.blog?.title}
                </h1>

                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {data?.blog?.description}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground border-b pb-4 sm:pb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span className="font-medium text-gray-700">
                      {data?.blog?.author}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />

                    <span>
                      {t("published_on")}{" "}
                      {format(
                        data?.blog?.createdAt || new Date(),
                        "MMMM d, yyyy"
                      )}
                    </span>
                  </div>

                  <Social
                    url={`${window.location.origin}/blogs/${
                      data?.blog?.id
                    }/${slugify(data?.blog?.title)}`}
                    text={slugify(data?.blog?.title)}
                  />
                </div>
              </div>

              <RenderTextEditor
                content={data?.blog?.content || ""}
                styles={{ paddingTop: 0 }}
              />
            </article>
          </div>
          <RelatedBlogs blogs={data?.related} />
        </section>
      ) : (
        <div className="mb-16 md:mb-20 mx-4 sm:mx-0">
          <NoDataFound />
        </div>
      )}
    </section>
  );
};
