import { Shimmer } from "@/components/common/shimmer";
import { ProductsShimmer } from "./product";

export const SampleInfoShimmer = () => {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 mx-4 sm:mx-0 mb-20">
        <div className="md:col-span-1">
          <div className="relative border rounded-lg">
            <div className="relative flex items-center justify-center rounded-t-lg rounded-b-0 overflow-hidden">
              <Shimmer className="absolute top-2 sm:top-4 left-2 sm:left-4 rounded-full shadow-lg z-20 h-10 w-10" />
              <Shimmer className="relative z-10 rounded-t-lg rounded-b-0 w-full h-[350px] md:h-[380px] lg:h-[600px]" />
            </div>

            <div className="flex gap-3 items-center justify-center pb-4">
              {[1, 2, 3, 4].map((index) => (
                <Shimmer
                  key={index}
                  className="relative size-12 md:size-16 rounded-lg"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-1 flex flex-col justify-between">
          <div className="space-y-2 sm:space-y-4">
            <Shimmer className="h-5 w-full rounded-lg" />
            <Shimmer className="h-8 md:h-10 w-4/5 rounded-lg" />

            <div className="my-4 flex gap-3 items-end">
              <Shimmer className="w-24 h-6 md:w-32 md:h-8 rounded-lg" />
              <Shimmer className="w-20 h-5 md:w-28 md:h-6 rounded-lg" />
            </div>
            <div className="flex flex-col gap-3 border p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <Shimmer className="w-8 h-6" />
                <Shimmer className="h-5 w-2/4" />
              </div>
              <div className="flex items-center gap-3">
                <Shimmer className="w-5 h-5" />
                <div className="w-full flex items-center">
                  <div className="flex items-center gap-2">
                    <Shimmer className="h-4 w-2/4" />
                  </div>
                  <Shimmer className="h-4 w-3/4" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shimmer className="w-5 h-5" />
                <div className="w-full flex items-center">
                  <div className="flex items-center gap-2">
                    <Shimmer className="h-4 w-2/4" />
                  </div>
                  <Shimmer className="h-4 w-3/4" />
                </div>
              </div>
            </div>
          </div>

          <div className="my-3">
            <Shimmer className="h-8 w-1/2 rounded-lg mb-3" />

            <ul className="space-y-2">
              {Array.from({ length: 10 }).map((_, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <Shimmer className="w-2 h-2 rounded-full mt-2 flex-shrink-0" />
                  <Shimmer
                    className={`h-5 md:h-6 rounded-lg ${
                      index % 2 ? "w-full" : "w-3/5"
                    }`}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Shimmer className="w-3/6 h-5 rounded-lg mb-2" />
            <Shimmer className="w-full h-12 rounded-lg" />
          </div>
        </div>
      </div>
      <ProductsShimmer length={3} />
    </div>
  );
};
