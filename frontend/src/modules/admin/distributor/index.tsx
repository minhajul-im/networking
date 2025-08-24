"use client";

import React from "react";
import { useModal } from "@/hooks/use-modal";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddEditDistributor } from "./add-edit";
import {
  useDeleteDistributor,
  useStoreDistributor,
  useUpdateDistributor,
} from "@/controllers/admin-distributor.controller";
import { DistributorType } from "@/types/distributor.type";
import { DistributorList } from "./list";

export const DistributorPage = () => {
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeleteDistributor(onHideModal);
  const {
    storeLoading,
    storeErrors,
    storeControl,
    storeRegister,
    onStoreSubmitFn,
  } = useStoreDistributor(onHideModal);
  const {
    updateLoading,
    updateErrors,
    updateControl,
    updateRegister,
    onUpdateSubmitFn,
  } = useUpdateDistributor(onHideModal, modalConfig.data as DistributorType);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">
            Distributors & Wholesaler List
          </h1>
          <Button
            onClick={() => onShowModal("ADD", "Add Distributor", "max-w-3xl")}>
            <Plus className="h-4 w-4 mr-0 md:mr-1" /> Add
          </Button>
        </div>
        <DistributorList onShowModal={onShowModal} />
      </section>

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "ADD" && (
          <AddEditDistributor
            control={storeControl}
            errors={storeErrors}
            isPending={storeLoading}
            register={storeRegister}
            onSubmitFn={onStoreSubmitFn}
            onClose={onHideModal}
          />
        )}
        {modalConfig.type === "EDIT" && (
          <AddEditDistributor
            control={updateControl}
            errors={updateErrors}
            isPending={updateLoading}
            register={updateRegister}
            onSubmitFn={onUpdateSubmitFn}
            onClose={onHideModal}
          />
        )}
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
