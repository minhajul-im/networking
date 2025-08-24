import React from "react";
import { Shimmer } from "@/components/common/shimmer";
import { BlogsShimmer } from "./blog";

export const BlogInfoShimmer = () => {
  return (
    <div>
      <div className="mb-16 sm:mb-20">
        <div className="aspect-[16/10] md:aspect-[16/5] relative overflow-hidden">
          <Shimmer className="absolute w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>

        <div className="container mx-auto py-8 max-w-5xl">
          <article className="bg-white rounded-0 shadow-none sm:rounded-lg sm:shadow-lg -mt-0 sm:-mt-20 relative z-10">
            <div className="p-4 sm:p-6 md:p-8">
              <Shimmer className="h-7 sm:h-9 w-4/5 rounded-lg mb-4" />

              <div className="flex flex-col gap-1 mb-6">
                <Shimmer className="h-4" />
                <Shimmer className="h-4 w-4/5" />
                <Shimmer className="h-4 w-3/5" />
                <Shimmer className="h-4 w-2/5" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground border-b pb-4 sm:pb-6">
                <div className="flex items-center gap-2">
                  <Shimmer className="w-4 h-4 rounded-full" />
                  <Shimmer className="w-16 sm:w-24 h-3 rounded-lg" />
                </div>
                <div className="flex items-center gap-2">
                  <Shimmer className="w-4 h-4 rounded" />
                  <Shimmer className="w-20 sm:w-28 h-3 rounded-lg" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 p-4 sm:p-6">
              {[...Array(30)].map((_, i: number) => (
                <Shimmer
                  key={i}
                  className={`h-3 rounded-lg ${
                    i % 3 === 0 ? "w-4/5" : "w-full"
                  } ${i % 5 === 0 ? "" : "mt-4"}`}
                />
              ))}
            </div>
          </article>
        </div>
      </div>
      <div className="mb-16 sm:mb-20">
        <BlogsShimmer />
      </div>
    </div>
  );
};
