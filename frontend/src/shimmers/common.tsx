import { Shimmer } from "@/components/common/shimmer";
import React from "react";

export const SectionTitleShimmer = () => {
  return (
    <div className="flex justify-between items-start sm:items-end gap-4 mb-6 md:mb-8 px-4 md:px-0">
      <div className="flex items-end">
        <Shimmer className="h-8 md:h-10 lg:h-14 w-[250px] md:w-xs lg:w-xl rounded-lg" />
        <Shimmer className="h-1 w-10 md:w-24 lg:w-36 rounded-lg" />
      </div>
    </div>
  );
};
