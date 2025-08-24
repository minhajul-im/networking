"use client";

import { Button } from "@/components/ui/button";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { PromoCodeList } from "./list";
import Link from "next/link";
import {
  useDeletePromoCode,
  useGetPromoCode,
} from "@/controllers/admin-promo-code.controller";
import { Plus } from "lucide-react";

export const PromoCodePage = () => {
  const { isLoading, data } = useGetPromoCode();

  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeletePromoCode(onHideModal);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex flex-col justify-start items-start gap-1">
            <h1 className="text-2xl  font-semibold">Promo Code List</h1>

            <p className="text-muted-foreground">Here is your all promo code</p>
          </div>
          <Link href="/admin/promo-code/add">
            <Button>
              <Plus /> Add
            </Button>
          </Link>
        </div>

        <PromoCodeList
          promoCodeList={data}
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
