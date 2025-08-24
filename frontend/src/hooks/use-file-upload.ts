import { ImageKeyType } from "@/types/common.type";
import { SiteStateType } from "@/types/settings.type";
import React, { useEffect, useRef, useState } from "react";

export const useFileUploadPreview = (init: SiteStateType = {}) => {
  const [images, setImages] = useState<SiteStateType>(init);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([null, null]);

  const onUploadFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: ImageKeyType
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImages((prev) => ({
      ...prev,
      [type]: {
        preview: URL.createObjectURL(file),
        file,
      },
    }));
  };

  const onDeleteFile = (type: ImageKeyType) => {
    if (images[type]?.preview) {
      URL.revokeObjectURL(images[type]!.preview);
    }

    setImages((prev) => ({
      ...prev,
      [type]: null,
    }));

    const index = type === "logo" ? 0 : 1;
    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index]!.value = "";
    }
  };

  const setFileInputRef = (el: HTMLInputElement | null, index: number) => {
    fileInputRefs.current[index] = el;
  };

  useEffect(() => {
    return () => {
      if (images.logo?.preview) URL.revokeObjectURL(images.logo.preview);
      if (images.favicon?.preview) URL.revokeObjectURL(images.favicon.preview);
      if (images.brandThumbnail?.preview)
        URL.revokeObjectURL(images.brandThumbnail.preview);
    };
  }, [images]);

  return {
    setFileInputRef,
    onDeleteFile,
    onUploadFile,
    images,
    setImages,
    fileInputRefs,
  };
};
