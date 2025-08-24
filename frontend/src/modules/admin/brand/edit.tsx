"use client";

import { useUpdateBrand } from "@/controllers/admin-brand.controller";
import { UpdateBrandProps } from "@/types/brand.type";
import { BrandFrom } from "./form";

export const UpdateBrand = ({ onClose, brand }: UpdateBrandProps) => {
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
  } = useUpdateBrand(onClose, brand);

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
