import { useGetContentMutation } from "@/api/hooks/content/use-get-content.mutation";
import { useEffect, useState } from "react";
import { RETURN_POLICY } from "@/constant";
import { useStoreContentMutation } from "@/api/hooks/content/use-store-content.mutation";
import { StoreContentSchema } from "@/schemas/content.schema";
import toast from "react-hot-toast";
import { useUpdateContentMutation } from "@/api/hooks/content/use-update-content.mutation";
import { z } from "zod";
import { ContentType } from "@/types/content.type";

export const useUpdateStoreContent = () => {
  const { data, isLoading } = useGetContentMutation();
  const { isPending: storePending, mutate: storeHook } =
    useStoreContentMutation();
  const { isPending: updatePending, mutate } = useUpdateContentMutation();

  const [content, setContent] = useState("");
  const [seo, setSeo] = useState({
    metaTitle: "",
    metaDescription: "",
  });
  const [activeTab, setActiveTab] = useState(RETURN_POLICY);

  useEffect(() => {
    if (!isLoading && data && data?.data && data?.data?.length > 0) {
      const existingEntry = data?.data?.find(
        (entry: ContentType) => entry.type === activeTab
      );
      if (existingEntry) {
        setContent(existingEntry.content || "");
        setSeo({
          metaTitle: existingEntry.metaTitle || "",
          metaDescription: existingEntry.metaDescription || "",
        });
      }
    } else {
      setContent("");
      setSeo({ metaTitle: "", metaDescription: "" });
    }
  }, [activeTab, data, isLoading]);

  const onChangeSeo = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    setSeo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmitFn = () => {
    const object = {
      metaTitle: seo.metaTitle || undefined,
      metaDescription: seo.metaDescription || undefined,
      content: content || undefined,
      type: activeTab,
    };

    try {
      const validatedData = StoreContentSchema.parse(object);

      const existingEntry = data?.data?.find(
        (entry: ContentType) => entry.type === activeTab
      );

      if (existingEntry) {
        mutate(
          { id: existingEntry.id, data: validatedData },
          {
            onSuccess: (res) => {
              if (res?.status) {
                toast.success(res.message || "Content updated successfully");
              }
            },
            onError: (error) => {
              toast.error(error.message || "Failed to update content");
            },
          }
        );
      } else {
        storeHook(validatedData, {
          onSuccess: (res) => {
            if (res?.status) {
              toast.success(res.message || "Content created successfully");
            }
          },
          onError: (error) => {
            toast.error(error.message || "Failed to create content");
          },
        });
      }
    } catch (error) {
      console.error("Validation error:", error);
      if (error instanceof z.ZodError) {
        error.issues.forEach((issue) => {
          toast.error(issue.message);
        });
      } else {
        toast.error("An unexpected error occurred");
      }
    }
  };

  return {
    content,
    setContent,
    seo,
    setSeo,
    activeTab,
    setActiveTab,
    isLoading: storePending || updatePending,
    onChangeSeo,
    onSubmitFn,
  };
};
