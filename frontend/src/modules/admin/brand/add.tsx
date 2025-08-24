"use client";

import { useStoreBrand } from "@/controllers/admin-brand.controller";
import { AddBrandProps } from "@/types/brand.type";
import { BrandFrom } from "./form";

export const AddBrand = ({ onClose }: AddBrandProps) => {
  const {
    video,
    setVideo,
    onSubmitFn,
    isPending,
    errors,
    register,
    images,
    onDeleteFile,
    onUploadFile,
    setFileInputRef,
  } = useStoreBrand(onClose);
  return (
    <BrandFrom
      video={video}
      setVideo={setVideo}
      onClose={onClose}
      onSubmitFn={onSubmitFn}
      isPending={isPending}
      errors={errors}
      register={register}
      images={images}
      onDeleteFile={onDeleteFile}
      onUploadFile={onUploadFile}
      setFileInputRef={setFileInputRef}
    />
  );
};
