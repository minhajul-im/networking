"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaqType } from "@/types/faqs.type";
import { SectionTitle } from "@/components/common/section-title";
import { useTranslations } from "next-intl";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { useConfig } from "@/layouts/front-store/provider/config";
import { NoDataFound } from "@/components/common/no-data-found";

export const FaqSection = () => {
  const t = useTranslations("Faq");
  const { faqs = [] } = useConfig();

  return (
    <section className="mb-16 sm:mb-20">
      <SectionTitle title={t("title")} />

      <article className="mx-4 sm:mx-0">
        <Accordion type="single" collapsible className="w-full">
          {faqs && faqs?.length > 0 ? (
            faqs?.map((faq: FaqType, j: number) => (
              <AnimationWrapper
                key={faq.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: j * 0.05 }}>
                <AccordionItem key={faq.id} value={`faq-${faq.id}`}>
                  <AccordionTrigger className="text-left font-semibold text-base sm:text-lg cursor-pointer">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground tracking-relaxed text-base sm:text-lg">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </AnimationWrapper>
            ))
          ) : (
            <NoDataFound
              title="No faq found"
              description="Will be available soon"
            />
          )}
        </Accordion>
      </article>
    </section>
  );
};
