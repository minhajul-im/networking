"use client";

import React from "react";
import { ProductsShimmer } from "@/shimmers/product";
import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/common/section-title";
import { useGetProducts } from "@/controllers/user-product.controller";
import { NoDataFound } from "@/components/common/no-data-found";
import { ProductType } from "@/types/product.type";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { ProductWithTitleType } from "@/types/home.type";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { NoSearchProductsFound } from "./no-product-search";
import { useTranslations } from "next-intl";

export const ProductsPage = () => {
  const t = useTranslations("Product");

  const { data, isLoading, onSearch, filter } = useGetProducts();

  return (
    <section className="mt-5 sm:mt-8 sm:mb-20">
      <div className="flex justify-end mx-4 md:mx-0 mb-6 md:mb-2">
        <Input
          type="search"
          value={filter?.search}
          onChange={onSearch}
          placeholder="Search..."
          className={cn(
            "focus:outline-none focus:ring-[1px] focus:ring-primary transition max-w-md"
          )}
        />
      </div>
      {isLoading ? (
        <ProductsShimmer length={6} />
      ) : data && data?.length > 0 ? (
        data?.map((item: ProductWithTitleType, i: number) => (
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
                <div className="col-span-3 mx-4 sm:mx-0">
                  <NoSearchProductsFound searchQuery={filter?.search || ""} />
                </div>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="mx-4 sm:mx-0">
          <SectionTitle title={t("our_products")} />
          <NoDataFound
            title="No products found"
            description="Will be available soon"
          />
        </div>
      )}
    </section>
  );
};
