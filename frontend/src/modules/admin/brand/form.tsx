"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InputField } from "@/components/common/input-field";
import { VideoUpload } from "./video-upload";
import { BrandFormProps } from "@/types/brand.type";
import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { Label } from "@/components/ui/label";

export const BrandFrom = ({
  onSubmitFn,
  errors,
  register,
  video,
  setVideo,
  onClose,
  isPending,
  images,
  onDeleteFile,
  onUploadFile,
  setFileInputRef,
}: BrandFormProps) => {
  const renderUploader = (type: "brandThumbnail") => {
    const image = images[type];
    const index = type === "brandThumbnail" ? 0 : 1;

    return (
      <div className="relative group">
        <div className="border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
          {image ? (
            <>
              <Image
                src={image.preview}
                alt={`brand preview`}
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-[160px] object-contain"
                onLoad={() => URL.revokeObjectURL(image.preview)}
              />
              <Button
                onClick={() => onDeleteFile(type)}
                variant="destructive"
                size="iconSm"
                className="absolute top-1 right-1">
                <X className="w-3 h-3" />
              </Button>
            </>
          ) : (
            <label className="w-full h-[160px] flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
              <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
              <p className="text-xs text-gray-500 text-center select-none">
                Upload a brand thumbnail
              </p>
              <input
                type="file"
                ref={(el) => setFileInputRef(el, index)}
                onChange={(e) => onUploadFile(e, type)}
                accept="image/*"
                className="hidden"
                id={`file-upload-${type}`}
              />
            </label>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-2 text-center">
          Brand thumbnail
        </p>
      </div>
    );
  };
  return (
    <form onSubmit={onSubmitFn}>
      <article className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InputField
                label="Brand Name"
                type="text"
                required={true}
                placeholder="Enter brand name"
                error={errors?.brandName?.message}
                {...register("brandName")}
              />

              <div className="flex flex-col gap-2">
                <Label>Brand Thumbnail</Label>
                {renderUploader("brandThumbnail")}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6 lg:col-span-1">
          <VideoUpload video={video} setVideo={setVideo} />
        </section>
      </article>

      <div className="flex justify-end gap-3 mt-8">
        <Button
          onClick={onClose}
          variant="outline"
          isLoading={isPending}
          disabled={isPending}
          type="button">
          Cancel
        </Button>
        <Button isLoading={isPending} disabled={isPending} type="submit">
          Submit
        </Button>
      </div>
    </form>
  );
};
