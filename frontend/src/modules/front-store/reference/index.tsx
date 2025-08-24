"use client";

import { NoDataFound } from "@/components/common/no-data-found";
import { SectionTitle } from "@/components/common/section-title";
import { RenderTextEditor } from "@/components/tiptap/render";
import { useGetReferenceContent } from "@/controllers/user-reference.controller";
import { keyToValue } from "@/helper/helper";
import { ContentShimmer } from "@/shimmers/content";

export const ReferencePage = () => {
  const { isLoading, data } = useGetReferenceContent();

  return (
    <section className="container mx-auto mt-6 sm:mt-10">
      {isLoading ? (
        <ContentShimmer />
      ) : data ? (
        <article className="mb-16 md:mb-20 max-w-5xl">
          <div className="pl-0 sm:pl-6">
            <SectionTitle title={keyToValue(data?.type as string)} />
          </div>
          <div className="mx-auto">
            <RenderTextEditor content={keyToValue(data?.content as string)} />
          </div>
        </article>
      ) : (
        <article className="mb-16 md:mb-20 mx-4">
          <NoDataFound
            title="No reference found"
            description="Will be updated soon"
          />
        </article>
      )}
    </section>
  );
};
