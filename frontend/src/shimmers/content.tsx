import { Shimmer } from "@/components/common/shimmer";
import { SectionTitleShimmer } from "./common";

export const ContentShimmer = () => {
  return (
    <article className="mb-16 mt-10 md:mb-20 max-w-5xl">
      <SectionTitleShimmer />
      <div className="mx-auto p-4 sm:p-6">
        <Shimmer className="w-full h-8 md:h-10 rounded-lg mb-5" />
        <div className="flex flex-col gap-1">
          {[...Array(30)].map((_, i: number) => (
            <Shimmer
              key={i}
              className={`h-3 rounded-lg ${i % 3 === 0 ? "w-4/5" : "w-full"} ${
                i % 5 === 0 ? "" : "mt-4"
              }`}
            />
          ))}
        </div>
      </div>
    </article>
  );
};
