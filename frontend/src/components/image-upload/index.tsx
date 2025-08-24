"use client";

import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ImageUploadProps } from "@/types/product.type";
import { Button } from "@/components/ui/button";
import { useUploadAndRemoveImage } from "@/controllers/admin-image-controller";

export const ImageUpload = ({ images, setImages }: ImageUploadProps) => {
  const { isLoading, onUploadFile, onDeleteFile, setFileInputRef } =
    useUploadAndRemoveImage(images, setImages);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Product Images
          <div className="w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-xs text-gray-600">?</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {images?.map((image, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                {image ? (
                  <>
                    <Image
                      src={image.preview}
                      alt={`Product image preview ${index + 1}`}
                      width={120}
                      height={120}
                      className="w-full h-full object-cover"
                      onLoad={() =>
                        image.preview && URL.revokeObjectURL(image.preview)
                      }
                    />
                    <Button
                      onClick={(e) => onDeleteFile(index, e)}
                      isLoading={isLoading}
                      disabled={isLoading}
                      variant="destructive"
                      size="iconSm"
                      type="button"
                      className="absolute top-1 right-1">
                      <X className="w-3 h-3" />
                    </Button>
                  </>
                ) : (
                  <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors">
                    <ImageIcon className="h-8 w-8 text-gray-400 mb-2" />
                    <p className="text-xs text-gray-500 text-center select-none">
                      Click to upload
                    </p>
                    <input
                      type="file"
                      ref={(el) => setFileInputRef(el, index)}
                      onChange={(e) => onUploadFile(e, index)}
                      accept="image/*"
                      className="hidden"
                      id={`file-upload-${index}`}
                    />
                  </label>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
