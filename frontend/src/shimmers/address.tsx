"use client";

import { Shimmer } from "@/components/common/shimmer";
import { cn } from "@/lib/utils";
import React from "react";

export const AddressShimmer = () => {
  return (
    <div className="flex flex-col gap-4">
      {[...Array(3)].map((_, i: number) => (
        <div
          key={i}
          className={cn(
            "flex rounded-lg border px-2 pt-2 pb-0 md:p-4",
            "flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-4"
          )}>
          <div className="flex flex-1 items-start gap-3 md:items-center">
            <Shimmer className="size-6 rounded-full" />
            <div className="flex-1">
              <Shimmer className="w-full h-8 rounded-lg" />
            </div>
            <div className="md:hidden">
              <Shimmer className="w-3 h-8 rounded-lg" />
            </div>
          </div>
          <div className="flex justify-end md:justify-start">
            <div className="hidden gap-1 md:flex">
              <Shimmer className="size-5 rounded-lg" />
              <Shimmer className="size-5 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
