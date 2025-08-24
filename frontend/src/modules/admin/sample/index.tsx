"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useModal } from "@/hooks/use-modal";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { SampleList } from "./list";
import {
  useAdminGetSamples,
  useDeleteSample,
} from "@/controllers/admin-sample.controller";

export const AdminSamplePage = () => {
  const { isLoading, data } = useAdminGetSamples();
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { isPending, onDeleteFn } = useDeleteSample(onHideModal);

  return (
    <>
      <section>
        <div className="flex items-center justify-between gap-3  mb-6">
          <h1 className="text-2xl  font-semibold">Sample List</h1>
          <Link href="/admin/samples/add">
            <Button>Add Sample</Button>
          </Link>
        </div>

        <SampleList
          sampleList={data}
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
