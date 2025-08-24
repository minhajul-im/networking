import { Shimmer } from "@/components/common/shimmer";
import React from "react";

export const FooterShimmer = () => {
  return (
    <footer className="w-full border-t bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex flex-col gap-8 px-4 py-10 md:px-6 lg:py-16">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold">
              <Shimmer className="h-10 sm:h-12 w-[150px] rounded" />
            </div>
            <Shimmer className="h-3 w-full rounded" />
            <Shimmer className="h-3 w-full rounded" />
            <Shimmer className="h-3 w-full rounded" />
            <div className="flex gap-4 items-center">
              {[...Array(3)].map((_, index) => (
                <Shimmer key={index} className="h-6 mr-4 w-6 rounded" />
              ))}
            </div>
          </div>
          {[...Array(3)].map((_, index) => (
            <div key={index} className="space-y-4">
              <Shimmer className="h-5 w-32 rounded-lg" />
              <ul className="space-y-2 text-sm">
                {[...Array(3)].map((_, index) => (
                  <li key={index}>
                    <Shimmer className="h-3 w-3/5 rounded-lg" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-center items-center border-t border-border/40 py-6">
        <div className="flex items-center justify-center gap-2">
          <Shimmer className="h-2 w-40 rounded" />
        </div>
      </div>
    </footer>
  );
};
