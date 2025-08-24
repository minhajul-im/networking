"use client";

import React from "react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { PostList } from "./list";

import {
  useDeletePost,
  useGetPosts,
} from "@/controllers/admin-post.controller";

export const PostPage = () => {
  const { data, isLoading } = useGetPosts();
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeletePost(onHideModal);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">Post List</h1>
          <Link
            href="/admin/posts/add"
            className={cn(buttonVariants({ variant: "default" }))}>
            Add Post
          </Link>
        </div>

        <PostList
          postList={data}
          isLoading={isLoading}
          onShowModal={onShowModal}
        />
      </section>

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "DELETE" && (
          <DeleteConfirm
            onClose={onHideModal}
            isLoading={isPending}
            onDelete={() => onDeleteFn(modalConfig?.data as number)}
          />
        )}
      </ModalWrapper>
    </>
  );
};
