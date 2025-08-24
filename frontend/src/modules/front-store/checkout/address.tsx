"use client";

import { ReactNode } from "react";
import { Plus, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup } from "@/components/ui/radio-group";
import { useModal } from "@/hooks/use-modal";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { useTranslations } from "next-intl";
import {
  useGetUserAddress,
  useUserDeleteAddress,
  useUserStoreUpdateAddress,
} from "@/controllers/user.address.controller";
import { DeleteConfirm } from "@/components/common/confirm-delete";
import { AddressForm } from "@/components/address";
import { AddressType } from "@/types/address.type";
import { AddressShimmer } from "@/shimmers/address";
import { AddressItem } from "./address-item";
import { useAuth } from "@/layouts/front-store/provider/auth";

interface Props {
  select: AddressType | null;
  onSelect: (address: AddressType) => void;
}

export const Address = ({ select, onSelect }: Props) => {
  const { token } = useAuth();

  const t = useTranslations("Address");

  const { isLoading, data } = useGetUserAddress(onSelect);
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();
  const { deleteLoading, onDeleteFn } = useUserDeleteAddress(onHideModal);
  const { control, errors, isPending, register, onSubmitFn } =
    useUserStoreUpdateAddress(onHideModal, modalConfig.data as AddressType);

  const addButton = (type?: string) => {
    return (
      <Button
        onClick={() =>
          onShowModal("ADD", t("form.buttons.add_new_address"), "max-w-2xl")
        }
        variant={type ? "active" : "outline"}>
        <Plus className="h-4 w-4 mr-0 md:mr-1" />
        {t("form.buttons.add_new_address")}
      </Button>
    );
  };

  const onEdit = (address: AddressType) => {
    onShowModal("EDIT", address.fullName, "max-w-2xl", address);
  };

  const onDelete = (address: AddressType) => {
    onShowModal("DELETE", address.fullName, "max-w-2xl", address.id);
  };

  const onSelectFn = (value: string) => {
    const selected = data?.data?.find(
      (a: AddressType) => a.id.toString() === value
    );
    if (selected) onSelect(selected);
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {t("title")}
          </CardTitle>

          {data && data?.data && data?.data?.length > 0 && addButton()}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <AddressShimmer />
          ) : !token ? (
            <NoAddress>
              <>{addButton("LOGIN_REQUIRED")}</>
            </NoAddress>
          ) : data?.data?.length === 0 ? (
            <NoAddress>
              <>{addButton("EMPTY")}</>
            </NoAddress>
          ) : (
            <RadioGroup
              value={select?.id?.toString()}
              onValueChange={onSelectFn}>
              {data?.data?.map((address: AddressType) => (
                <AddressItem
                  key={address.id}
                  address={address}
                  select={select}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </RadioGroup>
          )}
        </CardContent>
      </Card>

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "ADD" && (
          <AddressForm
            errors={errors}
            control={control}
            isPending={isPending}
            register={register}
            onSubmitFn={onSubmitFn}
            onClose={onHideModal}
          />
        )}

        {modalConfig.type === "EDIT" && (
          <AddressForm
            errors={errors}
            isPending={isPending}
            register={register}
            control={control}
            onSubmitFn={onSubmitFn}
            onClose={onHideModal}
          />
        )}

        {modalConfig.type === "DELETE" && (
          <DeleteConfirm
            title={t("delete_modal.title")}
            description={t("delete_modal.message")}
            cancelText={t("delete_modal.cancel")}
            confirmText={t("delete_modal.confirm")}
            isLoading={deleteLoading}
            onClose={onHideModal}
            onDelete={() => onDeleteFn(modalConfig?.data as number)}
          />
        )}
      </ModalWrapper>
    </>
  );
};

const NoAddress = ({ children }: { children: ReactNode }) => {
  const t = useTranslations("Address");
  return (
    <div className="flex justify-center items-center min-h-[200px]">
      <div className="flex flex-col gap-2 items-center text-center max-w-xs">
        <MapPin className="w-10 h-10 text-gray-400" />
        <h3 className="text-lg font-medium">{t("empty_state.title")}</h3>
        <p className="text-muted-foreground text-sm">
          {t("empty_state.subtitle")}
        </p>
        {children}
      </div>
    </div>
  );
};
