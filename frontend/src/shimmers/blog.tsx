import { Shimmer } from "@/components/common/shimmer";
import { SectionTitleShimmer } from "./common";

export const BlogCardShimmer = () => {
  return (
    <div className="group relative bg-gradient-to-br from-slate-50 to-white border border-slate-200/60 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 p-0 sm:p-0 lg:p-0">
      <div className="aspect-video relative overflow-hidden rounded-t-lg">
        <Shimmer className="relative z-10 rounded-t-lg rounded-b-0 w-full" />
      </div>

      <div className="space-y-2 p-4 sm:p-6 sm:space-y-4">
        <Shimmer className="h-7 md:h-9 w-full rounded-lg" />

        <div className="flex flex-col gap-1">
          <Shimmer className="w-full h-3 md:h-4 rounded-lg" />
          <Shimmer className="w-4/5 h-3 md:h-4 rounded-lg" />
          <Shimmer className="w-full h-3 md:h-4 rounded-lg" />
          <Shimmer className="w-3/5 h-3 md:h-4 rounded-lg" />
        </div>
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center">
            <Shimmer className="size-4 md:size-6 rounded-full" />
            <Shimmer className="w-20 sm:w-40 h-3 md:h-4 rounded-lg" />
          </div>
          <div className="flex gap-2 items-center">
            <Shimmer className="size-4 md:size-6 rounded" />
            <Shimmer className="w-20 sm:w-40 h-3 md:h-4 rounded-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const BlogsShimmer = ({ length = 6 }: { length?: number }) => {
  return (
    <div>
      <SectionTitleShimmer />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-4 sm:mx-0">
        {[...Array(length)].map((_, index) => (
          <BlogCardShimmer key={index} />
        ))}
      </div>
    </div>
  );
};
