import { Shimmer } from "@/components/common/shimmer";
import React from "react";

export const VideoShimmer = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:6 my-4 md:my-8 mx-4 md:mx-0">
      <Shimmer className="relative w-full h-[150px] md:h-[160px] bg-cover bg-center rounded-lg">
        <div className="absolute inset-0 flex items-center justify-center">
          <Shimmer className="size-20 rounded-full" />
        </div>
      </Shimmer>
      <Shimmer className="relative w-full h-[150px] md:h-[160px] bg-cover bg-center rounded-lg">
        <div className="absolute inset-0 flex items-center justify-center">
          <Shimmer className="size-20 rounded-full" />
        </div>
      </Shimmer>
    </section>
  );
};
