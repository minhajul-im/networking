"use client";

import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { FaqList } from "./list";
import { AddEditFaq } from "./add-edit";
import {
  useDeleteFaq,
  useStoreUpdateFaq,
} from "@/controllers/admin-faqs.controller";
import { FaqType } from "@/types/faqs.type";
import { Plus } from "lucide-react";

export const FaqsPage = () => {
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending: deleteLoading, onDeleteFn } = useDeleteFaq(onHideModal);
  const { isPending, onSubmitFn, errors, register } = useStoreUpdateFaq(
    onHideModal,
    modalConfig.data as FaqType
  );

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">FAQs List</h1>
          <Button onClick={() => onShowModal("ADD", "Create Faq", "max-w-2xl")}>
            <Plus /> Add FAQ
          </Button>
        </div>

        <FaqList onShowModal={onShowModal} />
      </section>
      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "EDIT" && (
          <AddEditFaq
            errors={errors}
            isPending={isPending}
            register={register}
            onSubmitFn={onSubmitFn}
            onClose={onHideModal}
          />
        )}
        {modalConfig.type === "ADD" && (
          <AddEditFaq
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
