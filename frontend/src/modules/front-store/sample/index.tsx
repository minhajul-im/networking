"use client";

import { NoDataFound } from "@/components/common/no-data-found";
import { useGetSampleById } from "@/controllers/user-sample.controller";
import { useTranslations } from "next-intl";
import { checkIsEmptyObj, slugify } from "@/helper/helper";
import { Images } from "../product/images";
import { Description } from "../product/description";
import { ChevronRight } from "lucide-react";
import { SampleButton } from "@/components/sample-card/button";
import { SampleInfoShimmer } from "@/shimmers/sample-info";
import { DeliveryInfo } from "./delivery-info";
import { SampleBreadcrumb } from "./breadcrumb";
import { ProductWithTitleType } from "@/types/home.type";
import { SectionTitle } from "@/components/common/section-title";
import { ProductType } from "@/types/product.type";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { ProductCard } from "@/components/product-card";

export const SamplePage = () => {
  const t = useTranslations("Product");
  const { isLoading, data } = useGetSampleById();

  return (
    <section className="my-16 md:my-20 ">
      {isLoading ? (
        <SampleInfoShimmer />
      ) : data && checkIsEmptyObj(data) ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 mx-4 sm:mx-0 mb-16 md:mb-20">
            <Images
              path={`/samples/${data?.sample.id}/${slugify(
                data?.sample.title
              )}`}
              url={`${window.location.origin}/samples/${
                data?.sample.id
              }/${slugify(data?.sample.title)}`}
              text={slugify(data?.sample.title)}
              images={data?.sample?.images}
            />

            <div className="md:col-span-1 flex flex-col justify-between">
              <div className="flex flex-col gap-1">
                <SampleBreadcrumb title={data?.sample?.title} />

                <h1 className="text-xl md:text-3xl font-bold mt-3">
                  {data?.sample?.title}
                </h1>

                <DeliveryInfo />
              </div>

              <Description description={data?.sample?.description} />

              <div>
                <div className="flex items-center gap-1 text-base mb-2 font-normal italic text-muted-foreground">
                  <p>
                    {t("brand")}: {data?.sample?.brand}
                  </p>
                  <ChevronRight className="w-4 h-4 " />
                  <p>
                    {t("category")}: {data?.sample?.category}
                  </p>
                </div>

                <SampleButton sample={data?.sample} />
              </div>
            </div>
          </div>
          {data?.products &&
            data?.products?.length > 0 &&
            data?.products?.map((item: ProductWithTitleType, i: number) => (
              <div key={i} className="mb-20">
                <SectionTitle title={item.title} />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {item?.data &&
                    item?.data?.length > 0 &&
                    item?.data?.map((product: ProductType, j: number) => (
                      <AnimationWrapper
                        key={product.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: j * 0.05 }}>
                        <ProductCard product={product} />
                      </AnimationWrapper>
                    ))}
                </div>
              </div>
            ))}
        </>
      ) : (
        <div className="mx-4 sm:mx-0">
          <NoDataFound />
        </div>
      )}
    </section>
  );
};
