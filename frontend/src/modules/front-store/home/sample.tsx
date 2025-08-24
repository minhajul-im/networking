"use client";

import { SampleCard } from "@/components/sample-card";
import { SampleType } from "@/types/sample.type";
import { SamplesShimmer } from "@/shimmers/sample";
import { NoDataFound } from "@/components/common/no-data-found";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { SectionTitle } from "@/components/common/section-title";
import { useTranslations } from "next-intl";
import { useConfig } from "@/layouts/front-store/provider/config";

interface Props {
  isLoading: boolean;
  samples?: SampleType[];
}

export const SampleForHome = ({ samples, isLoading }: Props) => {
  const { config } = useConfig();
  const t = useTranslations("Header");

  return config?.isActiveSample ? (
    <section className="mt-16 sm:mb-20">
      <SectionTitle title={t("cart.free_sample")} />
      {isLoading ? (
        <SamplesShimmer length={3} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {samples && samples?.length > 0 ? (
            samples?.map((sample: SampleType, i: number) => (
              <AnimationWrapper
                key={sample.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}>
                <SampleCard sample={sample} />
              </AnimationWrapper>
            ))
          ) : (
            <div className="col-span-3 mx-4 sm:mx-0">
              <NoDataFound
                title="No sample found"
                description="Will be available soon"
              />
            </div>
          )}
        </div>
      )}
    </section>
  ) : null;
};
