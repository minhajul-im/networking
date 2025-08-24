import { Shimmer } from "@/components/common/shimmer";
import React from "react";
import { SectionTitleShimmer } from "./common";

export const FaqShimmer = () => {
  return (
    <div className="container mx-auto mb-20">
      <SectionTitleShimmer />
      <div className="flex gap-4 flex-col mx-4 sm:mx-0">
        {[...Array(15)].map((_, index) => (
          <div key={index} className="flex items-center justify-between gap-2">
            <Shimmer className="h-5 w-full flex-1 rounded-lg" />
            <Shimmer className="h-4 w-4 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};
