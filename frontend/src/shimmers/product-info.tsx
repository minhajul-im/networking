import { Shimmer } from "@/components/common/shimmer";
import { ProductCardShimmer } from "./product";

export const ProductInfoShimmer = ({ length = 6 }: { length?: number }) => {
  return (
    <section>
      <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 mt-16 mb-20 mx-4 sm:mx-0">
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

            <div className="flex items-baseline gap-1 sm:gap-3">
              <Shimmer className="w-20 md:w-28 h-8 md:h-10 rounded-lg" />
              <Shimmer className="w-16 h-6 md:h-8 rounded-lg" />
              <Shimmer className="w-20 md:w-24 h-6 rounded-lg" />
              <Shimmer className="w-10 h-5 rounded-lg mt-1" />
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
            <Shimmer className="w-3/6 h-6 rounded-lg mb-2" />
            <Shimmer className="w-full h-12 rounded-lg" />

            <div className="flex gap-4 pt-4">
              <Shimmer className="w-28 h-6 rounded-lg" />
              <Shimmer className="w-32 h-6 rounded-lg" />
            </div>
          </div>
        </div>
      </div>

      <div className="mb-20">
        <div className="flex justify-between items-start sm:items-end gap-4 mb-6 md:mb-8 px-4 md:px-0">
          <Shimmer className="h-7 md:h-9 lg:h-10 w-2xs md:w-xs lg:w-sm rounded-lg" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[...Array(length)].map((_, index) => (
            <ProductCardShimmer key={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
