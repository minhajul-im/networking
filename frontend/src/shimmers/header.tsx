import { Shimmer } from "@/components/common/shimmer";
import React from "react";

export const HeaderShimmer = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg transition-all duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Shimmer className="ml-4 sm:ml-0 h-8 sm:h-12 w-[150px] rounded" />
        <div className="hidden md:flex gap-4 items-center">
          {[...Array(5)].map((_, index) => (
            <Shimmer key={index} className="h-8 w-32 rounded" />
          ))}
        </div>
        <div className="flex gap-2 sm:gap-4 items-center">
          {[...Array(3)].map((_, index) => (
            <Shimmer
              key={index}
              className="h-8 mr-4 sm:mr-0 md:h-10 w-8 md:w-10 rounded"
            />
          ))}
        </div>
      </div>
    </header>
  );
};
