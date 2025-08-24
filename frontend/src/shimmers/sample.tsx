import { Shimmer } from "@/components/common/shimmer";

const SampleCardShimmer = () => {
  return (
    <div className="group relative rounded-lg mx-4 md:mx-0 shadow-lg">
      <div className="relative flex items-center justify-center rounded-t-lg rounded-b-0 overflow-hidden">
        <Shimmer className="absolute top-2 sm:top-4 left-2 sm:left-4 rounded-full shadow-lg z-20 h-10 w-10" />
        <Shimmer className="absolute top-2 right-2 sm:top-3 sm:right-3 z-20 w-24 h-6 rounded-lg" />
        <Shimmer className="relative z-10 rounded-t-lg rounded-b-0  w-full md:h-[370px] h-[341px] lg:h-[494px]" />
      </div>

      <div className="space-y-2 p-4 sm:p-6">
        <Shimmer className="h-8 w-4/5 rounded-2xl" />

        <Shimmer className="w-28 h-6 rounded-lg" />
        <Shimmer className="w-full h-12 rounded-lg" />
      </div>
    </div>
  );
};

export const SamplesShimmer = ({ length = 3 }: { length?: number }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {[...Array(length)].map((_, index) => (
        <SampleCardShimmer key={index} />
      ))}
    </div>
  );
};
