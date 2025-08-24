"use client";

import React from "react";
import { InputField } from "@/components/common/input-field";
import { Button } from "@/components/ui/button";
import { useUserForgotPassword } from "@/controllers/user-auth.controller";
import { useTranslations } from "next-intl";
import { ModalShowType } from "@/types/common.type";

export interface Props {
  onShowModal: ModalShowType;
}

export const UserForgotModal = ({ onShowModal }: Props) => {
  const t = useTranslations("Header");
  const { register, isPending, errors, onSubmitFn } =
    useUserForgotPassword(onShowModal);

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
          label={t("auth.form.email_or_phone")}
          type="text"
          required={true}
          placeholder={t("auth.form.placeholders.email_or_phone")}
          error={errors.contact?.message && t("auth.form.errors.contact")}
          {...register("contact")}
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
