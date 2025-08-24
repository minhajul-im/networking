"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { ProductImage } from "@/components/product-card/image";
import { ShareButton } from "@/components/common/share-button";

interface Props {
  images?: string[];
  path: string;
  url: string;
  text: string;
}

export const Images = ({ path, url, text, images = [] }: Props) => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    if (images?.length > 0) {
      setSelectedImg(images[0]);
    } else {
      setSelectedImg(null);
    }
  }, [images]);

  return (
    <div className="md:col-span-1">
      <div className="relative border rounded-lg">
        <div className="aspect-square relative">
          <ProductImage url={path} src={selectedImg || "/placeholder.svg"}>
            <ShareButton url={url} text={text} />
          </ProductImage>
        </div>

        <div className="flex gap-3 items-center justify-center pb-4 overflow-x-auto py-2">
          {images?.map((img, index) => (
            <div
              key={index}
              onClick={() => setSelectedImg(img)}
              role="button"
              className={`relative size-12 md:size-16 rounded-lg border flex-shrink-0 flex items-center justify-center transition-all duration-200 cursor-pointer ${
                selectedImg === img ? "border-emerald-500" : "border-slate-200"
              }`}>
              <Image
                fill
                src={img}
                alt={`Product thumbnail ${index + 1}`}
                className="w-full h-full absolute rounded-lg object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
