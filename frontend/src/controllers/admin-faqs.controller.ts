import { useDeleteFaqsMutation } from "@/api/hooks/faqs/use-delete-faqs.mutation";
import { useStoreFaqsMutation } from "@/api/hooks/faqs/use-store-faqs.mutation";
import { useUpdateFaqsMutation } from "@/api/hooks/faqs/use-updatefaqs.mutation";
import { FaqCreateType, faqSchema } from "@/schemas/faqs.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { FaqType } from "@/types/faqs.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useStoreUpdateFaq = (onClose: () => void, faq?: FaqType) => {
  const { mutate, isPending: storeLoading } = useStoreFaqsMutation();
  const { mutate: updateHook, isPending } = useUpdateFaqsMutation();

  const form = useForm<FaqCreateType>({
    resolver: zodResolver(faqSchema),
    defaultValues: {
      question: faq?.question || "",
      answer: faq?.answer || "",
    },
  });

  useEffect(() => {
    if (faq) {
      form.reset({
        question: faq.question,
        answer: faq.answer,
      });
    } else {
      form.reset({
        question: "",
        answer: "",
      });
    }
  }, [faq, form]);

  const submitFn = (data: FaqCreateType) => {
    if (faq) {
      updateHook(
        { id: faq.id, data },
        {
          onSuccess: (res: ApiResponseWithObject<FaqType>) => {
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
        onSuccess: (res: ApiResponseWithObject<FaqType>) => {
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
    isPending: faq ? isPending : storeLoading,
    errors: form.formState.errors,
    register: form.register,
    onSubmitFn,
  };
};

export const useDeleteFaq = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteFaqsMutation();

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
