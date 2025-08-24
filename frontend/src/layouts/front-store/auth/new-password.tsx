"use client";

import React from "react";
import { InputField } from "@/components/common/input-field";
import { Button } from "@/components/ui/button";
import { useUserNewPassword } from "@/controllers/user-auth.controller";
import { useTranslations } from "next-intl";
import { UserType } from "@/types/user.type";

export interface Props {
  onHideModal: () => void;
  user: UserType;
}

export const UserNewPasswordModal = ({ onHideModal, user }: Props) => {
  const t = useTranslations("Header");
  const { register, isPending, errors, onSubmitFn } = useUserNewPassword(
    onHideModal,
    user
  );

  return (
    <form onSubmit={onSubmitFn} className="p-2 md:p-4">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold">{t("auth.signin_text.title")}</h1>
          <p className="text-balance text-muted-foreground">
            {t("auth.signin_text.sub_title")}
          </p>
        </div>

        <InputField
          label={t("auth.form.new_password")}
          type="text"
          required={true}
          placeholder={t("auth.form.placeholders.new_password")}
          error={
            errors.newPassword?.message && t("auth.form.errors.new_password")
          }
          {...register("newPassword")}
        />

        <Button
          type="submit"
          size="lg"
          isLoading={isPending}
          disabled={isPending}>
          {t("auth.submit")}
        </Button>
      </div>
    </form>
  );
};
