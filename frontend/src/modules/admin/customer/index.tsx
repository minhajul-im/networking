"use client";

import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { useDeleteBrand } from "@/controllers/admin-brand.controller";
import { UserList } from "./list";
import { UserAddressList } from "./address";
import { AddressType } from "@/types/address.type";

export const CustomerPage = () => {
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeleteBrand(onHideModal);

  return (
    <>
      <section>
        <div className="flex flex-col justify-between gap-2">
          <h1 className="text-2xl  font-semibold">User List</h1>
          <p>Here you can manage your users</p>
        </div>

        <UserList onShowModal={onShowModal} />
      </section>
      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "ADDRESS" && (
          <UserAddressList addresses={modalConfig.data as AddressType[]} />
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
