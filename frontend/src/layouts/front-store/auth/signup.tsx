"use client";

import React from "react";
import { InputField } from "@/components/common/input-field";
import { Button } from "@/components/ui/button";
import { useUserSignUp } from "@/controllers/user-auth.controller";
import { useTranslations } from "next-intl";
import { ModalShowType } from "@/types/common.type";

export interface Props {
  onShowModal: ModalShowType;
}

export const UserSignupModal = ({ onShowModal }: Props) => {
  const t = useTranslations("Header");
  const { register, isPending, errors, onSubmitFn } =
    useUserSignUp(onShowModal);

  return (
    <form onSubmit={onSubmitFn} className="p-2 md:p-4">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold">{t("auth.signup_text.title")}</h1>
          <p className="text-balance text-muted-foreground">
            {t("auth.signup_text.sub_title")}
          </p>
        </div>
        <InputField
          label={t("auth.form.name")}
          type="text"
          required={true}
          placeholder={t("auth.form.placeholders.name")}
          error={errors.name?.message && t("auth.form.errors.name")}
          {...register("name")}
        />
        <InputField
          label={t("auth.form.email_or_phone")}
          type="text"
          required={true}
          placeholder={t("auth.form.placeholders.email_or_phone")}
          error={errors.contact?.message && t("auth.form.errors.contact")}
          {...register("contact")}
        />
        <InputField
          label={t("auth.form.password")}
          type="password"
          required={true}
          placeholder={t("auth.form.placeholders.password")}
          error={errors.password?.message && t("auth.form.errors.password")}
          {...register("password")}
        />

        <Button
          type="submit"
          size="lg"
          isLoading={isPending}
          disabled={isPending}>
          {t("auth.signin")}
        </Button>
      </div>
    </form>
  );
};
