"use client";

import { useGetBrandMutation } from "@/api/hooks/brand/use-get-brand.mutation";
import { BrandList } from "./list";
import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { AddBrand } from "./add";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { ShowVideo } from "@/components/common/show-video";
import { useDeleteBrand } from "@/controllers/admin-brand.controller";
import { UpdateBrand } from "./edit";
import { BrandUpdateType } from "@/types/brand.type";

export const BrandPage = () => {
  const { data, isLoading } = useGetBrandMutation();
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeleteBrand(onHideModal);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">Brand List</h1>
          <Button
            onClick={() => onShowModal("ADD", "Create Brand", "max-w-6xl")}>
            Add Brand
          </Button>
        </div>

        <BrandList
          brandList={data}
          isLoading={isLoading}
          onShowModal={onShowModal}
        />
      </section>
      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "ADD" && <AddBrand onClose={onHideModal} />}
        {modalConfig.type === "EDIT" && (
          <UpdateBrand
            brand={modalConfig?.data as BrandUpdateType}
            onClose={onHideModal}
          />
        )}
        {modalConfig.type === "VIEW-VIDEO" && (
          <ShowVideo url={modalConfig?.data as string} onClose={onHideModal} />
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
