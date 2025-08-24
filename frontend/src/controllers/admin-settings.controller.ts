import { useDeleteImageMutation } from "@/api/hooks/settings/use-delete-image.mutation";
import { useStoreConfigMutation } from "@/api/hooks/settings/use-store-config.mutation";
import { useStoreFilesMutation } from "@/api/hooks/settings/use-store-file.mutation";
import { useUpdateConfigMutation } from "@/api/hooks/settings/use-update-config.mutation";
import {
  siteUtilitySchema,
  SiteUtilitySchemaType,
} from "@/schemas/settings.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import {
  PromotionalBannerType,
  SettingsType,
  SiteStateType,
} from "@/types/settings.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useStoreUpdateSettings = (settings?: SettingsType) => {
  const { mutate, isPending: storeLoading } = useStoreConfigMutation();
  const { mutate: updateHook, isPending } = useUpdateConfigMutation();

  const options = useCallback(() => {
    return {
      // Site Info
      siteName: settings?.siteName ?? "",
      siteUrl: settings?.siteUrl ?? "",
      adminDashboardName: settings?.adminDashboardName ?? "",
      location: settings?.location ?? "",
      phone: settings?.phone ?? "",
      email: settings?.email ?? "",

      // Product Delivery
      productFeeDhaka: settings?.productFeeDhaka ?? 60,
      productFeeOutsideDhaka: settings?.productFeeOutsideDhaka ?? 120,
      productDeliveryDays: settings?.productDeliveryDays ?? "3-5 days",

      // Sample Delivery
      sampleFeeDhaka: settings?.sampleFeeDhaka ?? 30,
      sampleFeeOutsideDhaka: settings?.sampleFeeOutsideDhaka ?? 60,
      sampleDeliveryDays: settings?.sampleDeliveryDays ?? "2-3 days",
      isActiveSample: settings?.isActiveSample ?? true,

      // Social Media
      facebook: settings?.facebook ?? "",
      twitter: settings?.twitter ?? "",
      instagram: settings?.instagram ?? "",
      youtube: settings?.youtube ?? "",
      linkedin: settings?.linkedin ?? "",

      // Other Fields
      bkashNumber: settings?.bkashNumber ?? "",
      footerDescription: settings?.footerDescription ?? "",
      marqueeText: settings?.marqueeText ?? "",
      copyRightText: settings?.copyRightText ?? "",

      // Pixel Fileds
      facebookAdsId: settings?.facebookAdsId ?? "",
      googleAdsId: settings?.googleAdsId ?? "",
      googleAnalyticsId: settings?.googleAnalyticsId ?? "",
    };
  }, [settings]);

  const form = useForm<SiteUtilitySchemaType>({
    resolver: zodResolver(siteUtilitySchema),
    defaultValues: options(),
  });

  useEffect(() => {
    if (settings) form.reset(options());
  }, [settings, form, options]);

  const submitFn = (data: SiteUtilitySchemaType) => {
    if (settings) {
      updateHook(data, {
        onSuccess: (res: ApiResponseWithObject<SettingsType>) => {
          if (res?.status) {
            toast.success(res.message);
            form.reset();
          }
        },
      });
    } else {
      mutate(data, {
        onSuccess: (res: ApiResponseWithObject<SettingsType>) => {
          if (res?.status) {
            toast.success(res.message);
            form.reset();
          }
        },
      });
    }
  };

  const onSubmitFn = form.handleSubmit(submitFn);

  return {
    isPending: settings ? isPending : storeLoading,
    onSubmitFn,
    errors: form.formState.errors,
    register: form.register,
    control: form.control,
  };
};

export const useStoreUpdateSiteImage = (siteUtility: SettingsType) => {
  const init = {
    logo: siteUtility.siteLogo ? { preview: siteUtility.siteLogo } : null,
    favicon: siteUtility.favIcon ? { preview: siteUtility.favIcon } : null,
  };
  const [images, setImages] = useState<SiteStateType>(init);
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([null, null]);

  const { isPending, mutate } = useStoreFilesMutation("SITE");

  const onUploadFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "logo" | "favicon"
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

  const onDeleteFile = (type: "logo" | "favicon") => {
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
    };
  }, [images]);

  const handleSubmit = () => {
    const formData = new FormData();
    let hasFiles = false;

    if (images.logo?.file) {
      formData.append("images", images.logo.file);
      formData.append("imageTypes", "logo");
      hasFiles = true;
    }

    if (images.favicon?.file) {
      formData.append("images", images.favicon.file);
      formData.append("imageTypes", "favicon");
      hasFiles = true;
    }

    if (hasFiles) {
      formData.append("configId", siteUtility.id.toString());

      mutate(formData, {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            toast.success(res.message);
          }
        },
      });
    }
  };

  return {
    setFileInputRef,
    onDeleteFile,
    onUploadFile,
    images,
    fileInputRefs,
    handleSubmit,
    isPending,
  };
};

export const useStoreUpdateBanner = (siteUtility: SettingsType) => {
  const [images, setImages] = useState<PromotionalBannerType[]>(
    siteUtility.promotionalBanner?.length > 0
      ? siteUtility?.promotionalBanner?.map((item) => ({
          preview: item?.imageUrl,
          id: item?.id,
          isExisting: true,
        }))
      : []
  );
  const { isPending: storeLoading, mutate } = useStoreFilesMutation();
  const { isPending, mutate: deleteImgHook } = useDeleteImageMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const onUploadFile = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newImages = Array.from(files).map((file) => ({
      preview: URL.createObjectURL(file),
      file,
      isExisting: false,
    }));

    setImages((prev) => [...prev, ...newImages]);
    e.target.value = "";
  };

  const onDeleteFile = async (index: number) => {
    const imageToDelete = images[index];

    if (!imageToDelete) return;

    if (imageToDelete?.isExisting && imageToDelete.id) {
      deleteImgHook(
        { id: imageToDelete.id },
        {
          onSuccess: (res: ApiResponseSuccess) => {
            if (res?.status) {
              toast.success(res.message);
              setImages((prev) => prev.filter((_, i) => i !== index));
            }
          },
        }
      );
    } else {
      if (imageToDelete.preview) {
        URL.revokeObjectURL(imageToDelete.preview);
      }
      setImages((prev) => {
        const newImages = [...prev];
        newImages.splice(index, 1);
        return newImages;
      });
    }
  };

  const addMore = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    return () => {
      images.forEach((image) => {
        if (image?.preview) {
          URL.revokeObjectURL(image.preview);
        }
      });
    };
  }, [images]);

  const handleSubmit = () => {
    const formData = new FormData();
    formData.append("configId", siteUtility.id.toString());

    if (images?.length === 0) return;

    images?.forEach((item) => {
      if (item?.file) formData.append("images", item?.file);
    });

    mutate(formData, {
      onSuccess: (res: ApiResponseSuccess) => {
        if (res?.status) {
          toast.success(res.message);
        }
      },
    });
  };

  return {
    images,
    fileInputRef,
    isPending: storeLoading || isPending,
    handleSubmit,
    onDeleteFile,
    onUploadFile,
    addMore,
  };
};
