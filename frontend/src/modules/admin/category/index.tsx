"use client";

import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { useGetCategoryMutation } from "@/api/hooks/category/use-get-category.mutation";
import { CategoryList } from "./list";
import { AddEditCategory } from "./add-edit";
import {
  useDeleteCategory,
  useStoreUpdateCategory,
} from "@/controllers/admin-category.controller";
import { CategoryType } from "@/types/category.type";

export const CategoryPage = () => {
  const { data, isLoading } = useGetCategoryMutation();
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending: deleteLoading, onDeleteFn } =
    useDeleteCategory(onHideModal);
  const { isPending, onSubmitFn, errors, register } = useStoreUpdateCategory(
    onHideModal,
    modalConfig.data as CategoryType
  );

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">Category List</h1>
          <Button
            onClick={() => onShowModal("ADD", "Create Category", "max-w-xl")}>
            Add Category
          </Button>
        </div>

        <CategoryList
          categoryList={data}
          isLoading={isLoading}
          onShowModal={onShowModal}
        />
      </section>
      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "EDIT" && (
          <AddEditCategory
            errors={errors}
            isPending={isPending}
            register={register}
            onSubmitFn={onSubmitFn}
            onClose={onHideModal}
          />
        )}
        {modalConfig.type === "ADD" && (
          <AddEditCategory
            errors={errors}
            isPending={isPending}
            register={register}
            onSubmitFn={onSubmitFn}
            onClose={onHideModal}
          />
        )}

        {modalConfig.type === "DELETE" && (
          <DeleteConfirm
            onClose={onHideModal}
            isLoading={deleteLoading}
            onDelete={() => onDeleteFn(modalConfig?.data as number)}
          />
        )}
      </ModalWrapper>
    </>
  );
};
