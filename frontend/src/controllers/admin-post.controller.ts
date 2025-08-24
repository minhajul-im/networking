import { useDeletePostMutation } from "@/api/hooks/post/use-delete-post.mutation";
import { useGetPostMutation } from "@/api/hooks/post/use-get-post.mutation";
import { useStorePostMutation } from "@/api/hooks/post/use-store-post.mutation";
import { useUpdatePostMutation } from "@/api/hooks/post/use-update-post.mutation";
import { useFileUploadPreview } from "@/hooks/use-file-upload";
import { clearEditModal } from "@/redux/slice/edit-modal-slice";
import { RootStateType } from "@/redux/store";
import { PostSchema, PostSchemaType } from "@/schemas/post.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { PostType } from "@/types/post.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

export const useGetPosts = () => {
  const dispatch = useDispatch();

  const searchParams = useSearchParams();

  const { data, isLoading, refetch } = useGetPostMutation();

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

export const useStorePost = () => {
  const init = { postImage: null };

  const [content, setContent] = useState("");
  const { images, setImages, onDeleteFile, onUploadFile, setFileInputRef } =
    useFileUploadPreview(init);

  const { mutate, isPending } = useStorePostMutation();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostSchemaType>({
    resolver: zodResolver(PostSchema),
  });

  const submitFn = (data: PostSchemaType) => {
    const postData = new FormData();

    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }

    postData.append("content", content);

    Object.entries(data).forEach(([key, value]) => {
      if (typeof value !== "undefined" && value !== null) {
        postData.append(key, value.toString());
      }
    });
    if (images?.postImage?.file) {
      postData.append("images", images.postImage.file);
    }
    mutate(postData, {
      onSuccess: (res) => {
        if (res?.status) {
          toast.success(res.message);
          reset();
          setContent("");
          setImages(init);
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);

  return {
    isPending,
    onSubmitFn,
    errors,
    register,
    images,
    content,
    setContent,
    onDeleteFile,
    onUploadFile,
    setFileInputRef,
  };
};
export const useUpdatePost = () => {
  const router = useRouter();
  const post = useSelector((state: RootStateType) => state.modal) as PostType;

  useEffect(() => {
    if (!post) {
      router.push("/admin/posts");
      return;
    }
  }, [post, router]);

  const init = { postImage: post?.image ? { preview: post?.image } : null };

  const [content, setContent] = useState(post?.content);
  const { images, onDeleteFile, onUploadFile, setFileInputRef } =
    useFileUploadPreview(init);

  const { mutate, isPending } = useUpdatePostMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostSchemaType>({
    resolver: zodResolver(PostSchema),
    defaultValues: {
      title: post?.title,
      description: post?.description,
      author: post?.author,
    },
  });

  const submitFn = (data: PostSchemaType) => {
    const postData = new FormData();

    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }

    postData.append("content", content);

    Object.entries(data).forEach(([key, value]) => {
      if (typeof value !== "undefined" && value !== null) {
        postData.append(key, value.toString());
      }
    });
    if (images?.postImage?.file) {
      postData.append("images", images.postImage.file);
    }
    mutate(
      { data: postData, id: post.id },
      {
        onSuccess: (res: ApiResponseWithObject<PostType>) => {
          if (res?.status) {
            toast.success(res.message);
          }
        },
      }
    );
  };

  const onSubmitFn = handleSubmit(submitFn);

  return {
    isPending,
    onSubmitFn,
    errors,
    register,
    images,
    content,
    setContent,
    onDeleteFile,
    onUploadFile,
    setFileInputRef,
  };
};

export const useDeletePost = (onClose: () => void) => {
  const { mutate, isPending } = useDeletePostMutation();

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
