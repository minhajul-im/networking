"use client";

import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { DeleteConfirm } from "@/components/common/confirm-delete";

import { ProductConfigList } from "./list";
import { AddEditProductConfig } from "./add-edit";
import { Plus } from "lucide-react";
import {
  useDeleteProductConfig,
  useStoreUpdateProductConfig,
} from "@/controllers/admin-product-config.controller";
import { ProductConfigType } from "@/types/product-config";

export const ProductConfigPage = () => {
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending: deleteLoading, onDeleteFn } =
    useDeleteProductConfig(onHideModal);
  const { isPending, onSubmitFn, errors, register } =
    useStoreUpdateProductConfig(
      onHideModal,
      modalConfig.data as ProductConfigType
    );

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">
            Product Configuration List
          </h1>
          <Button
            onClick={() =>
              onShowModal("ADD", "Create Product Configuration", "max-w-xl")
            }>
            <Plus />
            Add New
          </Button>
        </div>

        <ProductConfigList onShowModal={onShowModal} />
      </section>
      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "EDIT" && (
          <AddEditProductConfig
            errors={errors}
            isPending={isPending}
            register={register}
            onSubmitFn={onSubmitFn}
            onClose={onHideModal}
          />
        )}
        {modalConfig.type === "ADD" && (
          <AddEditProductConfig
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
