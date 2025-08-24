import { useDeleteCategoryMutation } from "@/api/hooks/category/use-delete-category.mutation";
import { useStoreCategoryMutation } from "@/api/hooks/category/use-store-category.mutation";
import { useUpdateCategoryMutation } from "@/api/hooks/category/use-update-category.mutation";
import {
  createCategorySchema,
  CreateCategoryType,
} from "@/schemas/category.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { CategoryType } from "@/types/category.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useStoreUpdateCategory = (
  onClose: () => void,
  category?: CategoryType
) => {
  const { mutate, isPending: storeLoading } = useStoreCategoryMutation();
  const { mutate: updateHook, isPending } = useUpdateCategoryMutation();

  const form = useForm<CreateCategoryType>({
    resolver: zodResolver(createCategorySchema),
  });

  useEffect(() => {
    if (category) {
      form.reset({ categoryName: category?.categoryName });
    } else {
      form.reset({ categoryName: "" });
    }
  }, [category, form]);

  const submitFn = (data: CreateCategoryType) => {
    if (category) {
      updateHook(
        { id: category.id, data },
        {
          onSuccess: (res: ApiResponseWithObject<CategoryType>) => {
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
        onSuccess: (res: ApiResponseWithObject<CategoryType>) => {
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
    isPending: category ? isPending : storeLoading,
    onSubmitFn,
    errors: form.formState.errors,
    register: form.register,
  };
};

export const useDeleteCategory = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteCategoryMutation();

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
