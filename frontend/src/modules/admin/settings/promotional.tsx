"use client";

import Image from "next/image";
import { X, Plus, ImageIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SiteUtilityProps } from "@/types/settings.type";
import { useStoreUpdateBanner } from "@/controllers/admin-settings.controller";

export const PromotionalBanner = ({ siteUtility }: SiteUtilityProps) => {
  const {
    images,
    fileInputRef,
    onDeleteFile,
    onUploadFile,
    addMore,
    isPending,
    handleSubmit,
  } = useStoreUpdateBanner(siteUtility);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Promotional Banners
          <div className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-xs text-gray-600">?</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={onUploadFile}
            accept="image/*"
            className="hidden"
            multiple
          />

          <div className="grid grid-cols-1 gap-4">
            {images?.map((image, index) => (
              <div key={index} className="relative group min-h-[320px]">
                <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                  <Image
                    src={image.preview}
                    alt={`Promotional banner ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                    onLoad={() => URL.revokeObjectURL(image.preview)}
                  />
                  <Button
                    onClick={() => onDeleteFile(index)}
                    variant="destructive"
                    size="iconSm"
                    className="absolute top-2 right-2 transition-opacity">
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}

            <div
              className="h-[300px] w-full flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group"
              onClick={addMore}>
              <div className="text-center p-6 space-y-2">
                <div className="inline-flex items-center justify-center bg-gray-100 group-hover:bg-gray-200 rounded-full p-3 transition-colors mb-3">
                  <ImageIcon className="h-6 w-6 text-gray-500 group-hover:text-gray-700" />
                </div>

                <p className="font-medium text-gray-900 text-lg">
                  {images.length > 0
                    ? "Add More Promotional Banners"
                    : "Upload Promotional Banners"}
                </p>

                <p className="text-sm text-gray-500 max-w-xs mx-auto">
                  {images.length > 0
                    ? "Click to upload additional banners"
                    : "Drag & drop images here or click to browse"}
                </p>

                <div className="pt-2 flex items-center justify-center gap-1.5">
                  <Plus className="h-4 w-4 text-gray-400" />
                  <span className="text-xs text-gray-400 font-medium">
                    Supports JPG, PNG (Min. 300px height)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <Button
              type="button"
              isLoading={isPending}
              disabled={isPending}
              onClick={handleSubmit}>
              Submit
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
