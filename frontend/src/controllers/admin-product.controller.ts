import { useEffect, useState } from "react";
import { StoreProductSchema, StoreProductType } from "@/schemas/product.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  DeliveryStatusType,
  ImageFile,
  ProductType,
  ProductTypeAdmin,
} from "@/types/product.type";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import toast from "react-hot-toast";
import { useStoreProductMutation } from "@/api/hooks/product/use-store-product.mutation";
import { useDeleteProductMutation } from "@/api/hooks/product/use-delete-product.mutation";
import { useUpdateProductMutation } from "@/api/hooks/product/use-update-product.mutation";
import { useStatusProductMutation } from "@/api/hooks/product/use-status-product.mutation";
import { RootStateType } from "@/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useGetProductMutation } from "@/api/hooks/product/use-get-product.mutation";
import { clearEditModal } from "@/redux/slice/edit-modal-slice";
import { useRouter, useSearchParams } from "next/navigation";

export const useAdminGetProducts = () => {
  const dispatch = useDispatch();
  const { isLoading, data, refetch } = useGetProductMutation();

  const searchParams = useSearchParams();

  useEffect(() => {
    dispatch(clearEditModal());
  }, [dispatch]);

  useEffect(() => {
    if (searchParams.get("refresh")) {
      refetch();
    }
  }, [refetch, searchParams]);

  return { data, isLoading };
};

export const useAdminStoreProduct = () => {
  const initImg = Array(4).fill(null);
  const [images, setImages] = useState<ImageFile[]>(initImg);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<StoreProductType>({
    resolver: zodResolver(StoreProductSchema),
    defaultValues: {
      isDelivery: false,
    },
  });

  const { mutate, isPending } = useStoreProductMutation();

  const submitFn = (data: StoreProductType) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (typeof value !== "undefined") {
        formData.append(key, value === null ? "" : value.toString());
      }
    });

    images?.forEach((image) => {
      if (image?.file) {
        formData.append("images", image.file);
      }
    });

    mutate(formData, {
      onSuccess: (res: ApiResponseWithObject<ProductType>) => {
        if (res?.status) {
          toast.success(res.message);
          reset();
          setImages(initImg);
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);
  return {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  };
};

export const useAdminUpdateProduct = () => {
  const router = useRouter();

  const product = useSelector(
    (state: RootStateType) => state.modal
  ) as ProductTypeAdmin;

  useEffect(() => {
    if (!product) {
      router.push("/admin/products");
      return;
    }
  }, [product, router]);

  const initImg = Array(4)
    .fill(null)
    .map((_, index) => {
      return product?.images && product.images[index]
        ? {
            preview: product.images[index]?.imageUrl,
            isExisting: true,
            id: product.images[index]?.id,
          }
        : null;
    });

  const [images, setImages] = useState<ImageFile[]>(initImg);

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<StoreProductType>({
    resolver: zodResolver(StoreProductSchema),
    defaultValues: {
      brandId: product.brandId,
      categoryId: product.categoryId,
      isDelivery: product.isDelivery,
      description: product.description,
      discountPrice: product.discountPrice,
      metaDescription: product.metaDescription,
      metaTitle: product.metaTitle,
      price: product.price,
      title: product.title,
      packet: product.packet,
      pis: product.pis,
      quantityInStock: product.quantityInStock,
    },
  });

  const { mutate, isPending } = useUpdateProductMutation();

  const submitFn = (data: StoreProductType) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (typeof value !== "undefined") {
        formData.append(key, value === null ? "" : value.toString());
      }
    });

    images?.forEach((image) => {
      if (image?.file) {
        formData.append("images", image.file);
      }
    });

    mutate(
      { id: product.id, data: formData },
      {
        onSuccess: (res: ApiResponseWithObject<ProductType>) => {
          if (res?.status) {
            toast.success(res.message);
            reset();
          }
        },
      }
    );
  };

  const onSubmitFn = handleSubmit(submitFn);
  return {
    images,
    control,
    errors,
    setImages,
    onSubmitFn,
    register,
    isPending,
  };
};

export const useAdminStatusProduct = () => {
  const { mutate, isPending } = useStatusProductMutation();

  const onSubmitFn = (data: DeliveryStatusType) => {
    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<ProductType>) => {
        if (res?.status) {
          toast.success(res.message);
        }
      },
    });
  };

  return {
    statusLoading: isPending,
    onSubmitFn,
  };
};

export const useDeleteProduct = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteProductMutation();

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
