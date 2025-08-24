import Link from "next/link";
import React from "react";
import { slugify } from "@/helper/helper";
import { Badge } from "../ui/badge";
import { ProductImage } from "../product-card/image";
import { SampleType } from "@/types/sample.type";
import { SampleButton } from "./button";
import { useTranslations } from "next-intl";
import { ShareButton } from "../common/share-button";

export const SampleCard = ({ sample }: { sample: SampleType }) => {
  const t = useTranslations("Sample");

  const path = `/samples/${sample.id}/${slugify(sample.title)}`;
  const url = `${window.location.origin}/samples/${sample.id}/${slugify(
    sample.title
  )}`;

  return (
    <div className="col-span-1">
      <div className="group relative bg-gradient-to-br from-slate-50 to-white border border-slate-200/60 rounded-lg mx-4 md:mx-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
        <ProductImage
          src={sample?.images?.length > 0 ? sample.images[0] : ""}
          url={path}
          badge={t("free")}
          badgeType="red">
          <ShareButton url={url} text={slugify(sample.title)} />
        </ProductImage>

        <div className="space-y-2 p-4 sm:p-6 sm:space-y-4">
          <Link href={path}>
            <h3 className="text-lg sm:text-xl font-bold leading-tight line-clamp-1">
              {sample.title}
            </h3>
          </Link>

          <div className="my-2">
            <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
              {t("free_sample")}
            </Badge>
          </div>

          <SampleButton sample={sample} />
        </div>

        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </div>
  );
};
