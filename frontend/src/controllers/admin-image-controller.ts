import { useDeleteImageMutation } from "@/api/hooks/settings/use-delete-image.mutation";
import { ApiResponseSuccess } from "@/types/api.response.type";
import { ImageFile } from "@/types/product.type";
import { ChangeEvent, useRef } from "react";
import toast from "react-hot-toast";

export const useUploadAndRemoveImage = (
  images: ImageFile[],
  setImages: React.Dispatch<React.SetStateAction<ImageFile[]>>
) => {
  const { isPending, mutate } = useDeleteImageMutation();
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const onUploadFile = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newImages = [...images];
    newImages[index] = {
      preview: URL.createObjectURL(file),
      file: file,
      isExisting: false,
    };
    setImages(newImages);
  };

  const onDeleteFile = async (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const imageToDelete = images[index];
    if (!imageToDelete) return;

    if (imageToDelete.isExisting && imageToDelete.id) {
      mutate(
        { id: imageToDelete.id },
        {
          onSuccess: (res: ApiResponseSuccess) => {
            if (res?.status) {
              toast.success(res.message);
              setImages((prev) => {
                const updated = [...prev];
                updated[index] = null;
                return updated;
              });
            }
          },
        }
      );
    } else {
      if (imageToDelete.preview) {
        URL.revokeObjectURL(imageToDelete.preview);
      }
      setImages((prev) => {
        const updated = [...prev];
        updated[index] = null;
        return updated;
      });
    }

    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index]!.value = "";
    }
  };

  const setFileInputRef = (el: HTMLInputElement | null, index: number) => {
    fileInputRefs.current[index] = el;
  };

  return {
    isLoading: isPending || false,
    onUploadFile,
    onDeleteFile,
    setFileInputRef,
  };
};
