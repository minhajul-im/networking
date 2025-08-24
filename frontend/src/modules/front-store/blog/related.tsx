import { BlogCard } from "@/components/blog-card";
import { AnimationWrapper } from "@/components/common/animation-wrapper";
import { SectionTitle } from "@/components/common/section-title";
import { BlogType } from "@/types/post.type";
import { useTranslations } from "next-intl";
import React from "react";

interface Props {
  blogs?: BlogType[];
}
export const RelatedBlogs = ({ blogs }: Props) => {
  const t = useTranslations("Blog");

  return (
    <>
      {blogs && blogs?.length > 0 && (
        <SectionTitle title={t("our_latest_blogs")} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mx-4 sm:mx-0">
        {blogs &&
          blogs?.length > 0 &&
          blogs?.map((blog, i: number) => (
            <AnimationWrapper
              key={blog.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}>
              <BlogCard key={blog.id} blog={blog} />
            </AnimationWrapper>
          ))}
      </div>
    </>
  );
};
