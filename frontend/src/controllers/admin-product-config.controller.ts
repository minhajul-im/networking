import { useDeleteProductConfigMutation } from "@/api/hooks/product-config/use-delete-product-config.mutation";
import { useStoreProductConfigMutation } from "@/api/hooks/product-config/use-store-category.mutation";
import { useUpdateProductConfigMutation } from "@/api/hooks/product-config/use-update-category.mutation";
import {
  ProductConfigSchema,
  ProductConfigSchemaType,
} from "@/schemas/product-config.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { ProductConfigType } from "@/types/product-config";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useStoreUpdateProductConfig = (
  onClose: () => void,
  config?: ProductConfigType
) => {
  const { mutate, isPending: storeLoading } = useStoreProductConfigMutation();
  const { mutate: updateHook, isPending } = useUpdateProductConfigMutation();

  const form = useForm<ProductConfigSchemaType>({
    resolver: zodResolver(ProductConfigSchema),
    defaultValues: {
      title: config?.title || "",
      limit: config?.limit || 0,
      pis: config?.pis || 0,
    },
  });

  useEffect(() => {
    if (config) {
      form.reset({
        title: config.title,
        limit: config.limit,
        pis: config.pis,
      });
    } else {
      form.reset({
        title: "",
        limit: 0,
        pis: 0,
      });
    }
  }, [config, form]);

  const submitFn = (data: ProductConfigSchemaType) => {
    if (config) {
      updateHook(
        { id: config.id, data },
        {
          onSuccess: (res: ApiResponseWithObject<ProductConfigType>) => {
            if (res?.status) {
              onClose();
              toast.success(res.message);
              form.reset();
            }
          },
        }
      );
    } else {
      mutate(data, {
        onSuccess: (res: ApiResponseWithObject<ProductConfigType>) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
            form.reset();
          }
        },
      });
    }
  };

  const onSubmitFn = form.handleSubmit(submitFn);

  return {
    isPending: config ? isPending : storeLoading,
    errors: form.formState.errors,
    register: form.register,
    onSubmitFn,
  };
};

export const useDeleteProductConfig = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteProductConfigMutation();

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
