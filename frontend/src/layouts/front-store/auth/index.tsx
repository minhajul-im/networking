"use client";

import { useModal } from "@/hooks/use-modal";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { UserSignupModal } from "./signup";
import { UserSigninModal } from "./signin";
import { ModalWrapper } from "@/components/common/modal-wrapper";
import { UserProfileDropdown } from "./profile";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUserProfileMutation } from "@/api/hooks/user/use-user-profile.mutation";
import { UserForgotModal } from "./forgot";
import { useUserSignOut } from "@/controllers/user-auth.controller";
import { Separator } from "@/components/ui/separator";
import { LogOut } from "lucide-react";
import { useAuth } from "../provider/auth";
import { UserNewPasswordModal } from "./new-password";
import { UserType } from "@/types/user.type";

export const AuthButtons = () => {
  const t = useTranslations("Header");

  const { token } = useAuth();
  const { onSubmitFn, isPending } = useUserSignOut();
  const { data } = useUserProfileMutation(token as string);
  const { modalRef, modalConfig, onHideModal, onShowModal } = useModal();

  return (
    <>
      {token ? (
        data &&
        data?.data && (
          <>
            <div className="hidden md:block">
              <UserProfileDropdown
                user={data?.data}
                isPending={isPending}
                onSubmitFn={onSubmitFn}>
                <Avatar className="cursor-pointer border-green-500 border-2">
                  <AvatarImage src="" alt={data?.data?.name || "U"} />
                  <AvatarFallback className="text-green-500">
                    {(data?.data?.name?.charAt(0) || "U").toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </UserProfileDropdown>
            </div>
            <div className="block md:hidden">
              <Separator />
              <div className="flex flex-col gap-1 items-center mt-4">
                <h4 className="text-base font-semibold">
                  {t("auth.user_details")}
                </h4>
                <p className="text-sm">{data?.data?.name}</p>
                <p className="text-sm">{data?.data?.contact}</p>

                <div
                  className="text-red-600 focus:text-red-600 focus:bg-red-50 flex items-center gap-3 py-3 px-4"
                  onClick={onSubmitFn}
                  role="button">
                  <LogOut className="w-4 h-4 text-red-600" />
                  {t("auth.signout")}
                </div>
              </div>
            </div>
          </>
        )
      ) : (
        <div className="flex items-center gap-2">
          <Button
            onClick={() =>
              onShowModal("SIGNUP", t("auth.modal_titles.signup"), "max-w-xl")
            }
            variant="outline"
            size="sm">
            {t("auth.signup")}
          </Button>

          <Button
            onClick={() =>
              onShowModal("SIGNIN", t("auth.modal_titles.signin"), "max-w-xl")
            }
            size="sm"
            variant="active">
            {t("auth.signin")}
          </Button>
        </div>
      )}

      <ModalWrapper
        ref={modalRef}
        title={modalConfig.title}
        width={modalConfig.size}
        onHide={onHideModal}>
        {modalConfig.type === "SIGNUP" && (
          <UserSignupModal onShowModal={onShowModal} />
        )}
        {modalConfig.type === "SIGNIN" && (
          <UserSigninModal
            onShowModal={onShowModal}
            onHideModal={onHideModal}
          />
        )}

        {modalConfig.type === "FORGOT" && (
          <UserForgotModal onShowModal={onShowModal} />
        )}

        {modalConfig.type === "NEW_PASSWORD" && (
          <UserNewPasswordModal
            onHideModal={onHideModal}
            user={modalConfig.data as UserType}
          />
        )}
      </ModalWrapper>
    </>
  );
};
