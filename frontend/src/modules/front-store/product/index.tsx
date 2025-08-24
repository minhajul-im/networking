"use client";

import { Badge } from "@/components/ui/badge";
import { CartButton } from "@/components/product-card/button";
import { ProductPrice } from "@/components/product-card/price";
import { ProductInfoShimmer } from "@/shimmers/product-info";
import { useGetProductById } from "@/controllers/user-product.controller";
import { Description } from "./description";
import { checkIsEmptyObj, slugify } from "@/helper/helper";
import { NoDataFound } from "@/components/common/no-data-found";
import { Images } from "./images";
import Link from "next/link";
import { ProductBreadcrumb } from "./breadcrumb";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { SectionTitle } from "@/components/common/section-title";
import { ProductType } from "@/types/product.type";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { ProductCard } from "@/components/product-card";

export const ProductPage = () => {
  const t = useTranslations("Product");
  const { data, isLoading } = useGetProductById();

  return (
    <section>
      {isLoading ? (
        <ProductInfoShimmer />
      ) : data && checkIsEmptyObj(data) ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 mb-20 mt-6 sm:mt-10 mx-4 sm:mx-0">
            <Images
              path={`/products/${data?.product.id}/${slugify(
                data?.product.title
              )}`}
              url={`${window.location.origin}/products/${
                data?.product.id
              }/${slugify(data?.product.title)}`}
              text={slugify(data?.product.title)}
              images={data?.product?.images}
            />

            <div className="md:col-span-1 flex flex-col justify-between">
              <div className="flex flex-col gap-1">
                <ProductBreadcrumb title={data?.product?.title} />

                <h1 className="text-xl md:text-3xl font-bold mt-3">
                  {data?.product?.title}
                </h1>
                <ProductPrice type="INFO" product={data?.product} />

                <div className="flex items-center gap-2 mt-1">
                  <h6 className="text-sm text-muted-foreground font-semibold">
                    {t("packet")} :
                  </h6>
                  <p className="text-sm text-muted-foreground">
                    {`${data?.product?.packet} ${t("packet")} (${
                      data?.product?.pis * data?.product?.packet
                    } ${t("pis")})`}
                  </p>
                </div>
              </div>

              <Description description={data?.product?.description} />

              <div>
                <div className="flex items-center gap-1 text-base mb-2 font-normal italic text-muted-foreground">
                  <p>
                    {t("brand")}: {data?.product?.brand}
                  </p>
                  <ChevronRight className="w-4 h-4 " />
                  <p>
                    {t("category")}: {data?.product?.category}
                  </p>
                </div>
                <CartButton showCounter={true} product={data?.product} />

                <div className="flex gap-4 pt-4">
                  {data?.product?.isDelivery && (
                    <Badge
                      variant="outline"
                      className="bg-emerald-50 text-emerald-700 border-emerald-200">
                      {t("free_shipping")}
                    </Badge>
                  )}
                  <Link href="/terms-condition">
                    <Badge
                      variant="outline"
                      className="bg-blue-50 text-blue-700 border-blue-200">
                      {t("return_policy")}
                    </Badge>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <SectionTitle title={t("related_products")} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {data?.products &&
                data?.products?.length > 0 &&
                data?.products?.map((product: ProductType, j: number) => (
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
        </>
      ) : (
        <div className="my-16 md:my-20 mx-4 sm:mx-0">
          <NoDataFound />
        </div>
      )}
    </section>
  );
};
