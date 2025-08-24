"use client";

import { ArrowLeft } from "lucide-react";
import { PostFrom } from "./form";
import { useUpdatePost } from "@/controllers/admin-post.controller";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const EditPostPage = () => {
  const {
    onSubmitFn,
    isPending,
    errors,
    register,
    images,
    onDeleteFile,
    onUploadFile,
    content,
    setContent,
    setFileInputRef,
  } = useUpdatePost();

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/admin/posts?refresh=true"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-sm text-gray-600">Back to post list</p>
          <h1 className="text-2xl font-semibold">Update post</h1>
        </div>
      </div>
      <PostFrom
        onSubmitFn={onSubmitFn}
        isPending={isPending}
        errors={errors}
        register={register}
        images={images}
        onDeleteFile={onDeleteFile}
        onUploadFile={onUploadFile}
        setFileInputRef={setFileInputRef}
        content={content}
        setContent={setContent}
      />
    </section>
  );
};
