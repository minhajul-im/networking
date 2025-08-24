import React from "react";
import { Shimmer } from "@/components/common/shimmer";

export const BannerShimmer = () => {
  return (
    <div className="relative overflow-hidden rounded-lg">
      <div className="relative h-[400px] w-full overflow-hidden rounded-lg">
        <Shimmer className="absolute inset-0 w-full h-full" />
      </div>

      <Shimmer className="absolute w-10 h-10 left-4 top-1/2 -translate-y-1/2" />
      <Shimmer className="absolute w-10 h-10 right-4 top-1/2 -translate-y-1/2" />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {[...Array(6)].map((_, index: number) => (
          <Shimmer key={index} className="w-2.5 h-2.5 rounded-full" />
        ))}
      </div>
    </div>
  );
};
