"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useModal } from "@/hooks/use-modal";
import { ProductList } from "./list";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import {
  useAdminGetProducts,
  useDeleteProduct,
} from "@/controllers/admin-product.controller";

export const AdminProductsPage = () => {
  const { isLoading, data } = useAdminGetProducts();
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeleteProduct(onHideModal);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">Product List</h1>
          <Link href="/admin/products/add">
            <Button>Add Product</Button>
          </Link>
        </div>

        <ProductList
          productList={data}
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
