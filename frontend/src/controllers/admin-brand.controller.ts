import { useDeleteBrandMutation } from "@/api/hooks/brand/use-delete-brand.mutation";
import { useStoreBrandMutation } from "@/api/hooks/brand/use-store-brand.mutation";
import { useUpdateBrandMutation } from "@/api/hooks/brand/use-update-brand.mutation";
import { useFileUploadPreview } from "@/hooks/use-file-upload";
import { createBrandSchema, CreateBrandType } from "@/schemas/brand.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { BrandStateType, BrandType, BrandUpdateType } from "@/types/brand.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useStoreBrand = (onClose: () => void) => {
  const init = { brandThumbnail: null };

  const { images, onDeleteFile, onUploadFile, setFileInputRef } =
    useFileUploadPreview(init);

  const [video, setVideo] = useState<BrandStateType>(null);
  const { mutate, isPending } = useStoreBrandMutation();
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBrandType>({
    resolver: zodResolver(createBrandSchema),
  });

  const submitFn = (data: CreateBrandType) => {
    const postData = new FormData();
    postData.append("brandName", data.brandName);

    if (images?.brandThumbnail?.file) {
      postData.append("images", images.brandThumbnail.file);
    }

    if (video?.file) postData.append("video", video.file);

    mutate(postData, {
      onSuccess: (res: ApiResponseWithObject<BrandType>) => {
        if (res?.status) {
          onClose();
          toast.success(res.message);
          reset();
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);

  return {
    video,
    isPending,
    setVideo,
    onSubmitFn,
    errors,
    register,
    images,
    onDeleteFile,
    onUploadFile,
    setFileInputRef,
  };
};

export const useUpdateBrand = (onClose: () => void, brand: BrandUpdateType) => {
  const init = {
    brandThumbnail: brand?.brandThumbnail
      ? { preview: brand?.brandThumbnail }
      : null,
  };

  const { images, onDeleteFile, onUploadFile, setFileInputRef } =
    useFileUploadPreview(init);

  const [video, setVideo] = useState<BrandStateType>({
    preview: brand?.videoUrl,
  });
  const { mutate, isPending } = useUpdateBrandMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBrandType>({
    resolver: zodResolver(createBrandSchema),
    defaultValues: {
      brandName: brand.brandName,
    },
  });

  const submitFn = async (data: CreateBrandType) => {
    const postData = new FormData();
    postData.append("brandName", data.brandName);

    if (video?.file) postData.append("video", video.file);

    mutate(
      { id: brand.id, data: postData },
      {
        onSuccess: (res: ApiResponseWithObject<BrandType>) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
          }
        },
      }
    );
  };

  const onSubmitFn = handleSubmit(submitFn);

  return {
    video,
    isPending,
    setVideo,
    onSubmitFn,
    errors,
    register,
    images,
    onDeleteFile,
    onUploadFile,
    setFileInputRef,
  };
};

export const useDeleteBrand = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteBrandMutation();

  const onDeleteFn = (id: number) => {
    mutate(
      { id },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
          }
        },
      }
    );
  };

  return { isPending, onDeleteFn };
};
