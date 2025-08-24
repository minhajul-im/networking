import React from "react";
import { ProductsShimmer } from "@/shimmers/product";
import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/common/section-title";
import { NoDataFound } from "@/components/common/no-data-found";
import { ProductType } from "@/types/product.type";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { ProductWithTitleType } from "@/types/home.type";
import { useTranslations } from "next-intl";

interface Props {
  isLoading: boolean;
  products?: ProductWithTitleType[];
}

export const ProductSection = ({ products, isLoading }: Props) => {
  const t = useTranslations("Product");

  return (
    <section className="mt-16 sm:mb-20">
      {isLoading ? (
        <ProductsShimmer length={3} />
      ) : products && products?.length > 0 ? (
        products?.map((item: ProductWithTitleType, i: number) => (
          <div key={i} className="mb-20">
            <SectionTitle title={item.title} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {item?.data && item?.data?.length > 0 ? (
                item?.data?.map((product: ProductType, j: number) => (
                  <AnimationWrapper
                    key={product.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: j * 0.05 }}>
                    <ProductCard product={product} />
                  </AnimationWrapper>
                ))
              ) : (
                <NoDataFound />
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="mx-4 sm:mx-0">
          <SectionTitle title={t("our_products")} />
          <NoDataFound
            title="No product found"
            description="Will be available soon"
          />
        </div>
      )}
    </section>
  );
};
