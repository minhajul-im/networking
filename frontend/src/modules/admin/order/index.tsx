"use client";

import React from "react";
import { OrderList } from "./list";
import { useModal } from "@/hooks/use-modal";
import { useDeleteOrder } from "@/controllers/admin-order.controller";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { OrderItemType } from "@/types/order.type";
import { AddressType } from "@/types/address.type";
import { OrderItemList } from "./item-list";
import { OrderUserInfo } from "./user-info";

export const OrderPage = () => {
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeleteOrder(onHideModal);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">Order List</h1>
        </div>
        <OrderList onShowModal={onShowModal} />
      </section>

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "USER" && (
          <OrderUserInfo user={modalConfig.data as AddressType} />
        )}
        {modalConfig.type === "ITEM" && (
          <OrderItemList items={modalConfig.data as OrderItemType[]} />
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
