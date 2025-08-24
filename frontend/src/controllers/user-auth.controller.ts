import { useUserSigninMutation } from "@/api/hooks/auth/use-user-signin.mutation";
import { useUserSignoutMutation } from "@/api/hooks/auth/use-user-signout.mutation";
import { useUserSignupMutation } from "@/api/hooks/auth/use-user-signup.mutation";
import { removeLocalStorage, setLocalStorage } from "@/helper/helper";
import { clearCartFn } from "@/redux/slice/cart-slice";
import { clearSampleFn } from "@/redux/slice/sample-slice";
import {
  UserForgotSchema,
  UserForgotSchemaType,
  UserResetPasswordSchema,
  UserResetPasswordSchemaType,
  UserSignInSchema,
  UserSignInSchemaType,
  UserSignUpSchema,
  UserSignUpSchemaType,
} from "@/schemas/user.schema";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { ModalShowType } from "@/types/common.type";
import { UserAuthResType, UserType } from "@/types/user.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useStoreCart } from "./user-cart.controller";
import { useStoreSampleCart } from "./user-sample.controller";
import { persistor } from "@/redux/store";
import { useAuth } from "@/layouts/front-store/provider/auth";
import { useUserForgotMutation } from "@/api/hooks/auth/use-user-forgot.mutation";
import { useUserNewPasswordMutation } from "@/api/hooks/auth/use-user-new-password.mutation";

export const useUserSignUp = (onShowModal: ModalShowType) => {
  const t = useTranslations("Header");
  const { mutate, isPending } = useUserSignupMutation();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserSignUpSchemaType>({
    resolver: zodResolver(UserSignUpSchema),
  });

  const signinFn = (data: UserSignUpSchemaType) => {
    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<UserType>) => {
        if (res?.status) {
          reset();
          onShowModal("SIGNIN", "title", "max-w-xl");
          toast.success(t("auth.signup_success"));
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(signinFn);

  return { register, errors, isPending, onSubmitFn };
};

export const useUserSignIn = (onHideModal: () => void) => {
  const t = useTranslations("Header");

  const { onStoreCart } = useStoreCart();
  const { onStoreSample } = useStoreSampleCart();
  const { mutate, isPending } = useUserSigninMutation();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserSignInSchemaType>({
    resolver: zodResolver(UserSignInSchema),
  });

  const signinFn = (data: UserSignInSchemaType) => {
    mutate(data, {
      onSuccess: async (res: ApiResponseWithObject<UserAuthResType>) => {
        if (res?.status) {
          reset();
          removeLocalStorage("admin_token");
          setLocalStorage("token", res.data.token);
          toast.success(t("auth.signin_success"));
          await Promise.all([onStoreCart(), onStoreSample()]);
          onHideModal();
          window.location.reload();
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(signinFn);

  return { register, errors, isPending, onSubmitFn };
};

export const useUserSignOut = () => {
  const { setToken } = useAuth();
  const dispatch = useDispatch();
  const t = useTranslations("Header");

  const { mutate, isPending } = useUserSignoutMutation();

  const onSubmitFn = () => {
    mutate(undefined, {
      onSuccess: async (res: ApiResponseSuccess) => {
        if (res?.status) {
          dispatch(clearCartFn());
          dispatch(clearSampleFn());
          removeLocalStorage("token");
          await persistor.purge();
          setToken(null);
          toast.success(t("auth.signout_success"));
          window.location.reload();
        }
      },
    });
  };

  return { onSubmitFn, isPending };
};

export const useUserForgotPassword = (onShowModal: ModalShowType) => {
  const t = useTranslations("Header");
  const { mutate, isPending } = useUserForgotMutation();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserForgotSchemaType>({
    resolver: zodResolver(UserForgotSchema),
  });

  const submitFn = (data: UserForgotSchemaType) => {
    mutate(data, {
      onSuccess: async (res: ApiResponseWithObject<UserAuthResType>) => {
        if (res?.status) {
          reset();
          onShowModal(
            "NEW_PASSWORD",
            t("auth.modal_titles.new_password"),
            "max-w-xl",
            res?.data
          );
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);

  return { register, errors, isPending, onSubmitFn };
};
export const useUserNewPassword = (onHideModal: () => void, user: UserType) => {
  const t = useTranslations("Header");
  const { onStoreCart } = useStoreCart();
  const { onStoreSample } = useStoreSampleCart();
  const { mutate, isPending } = useUserNewPasswordMutation();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserResetPasswordSchemaType>({
    resolver: zodResolver(UserResetPasswordSchema),
  });

  const submitFn = (formData: UserResetPasswordSchemaType) => {
    const data = { ...formData, contact: user?.contact };

    mutate(data, {
      onSuccess: async (res: ApiResponseWithObject<UserAuthResType>) => {
        if (res?.status) {
          reset();
          removeLocalStorage("admin_token");
          setLocalStorage("token", res.data.token);
          toast.success(t("auth.reset_password_success"));
          await Promise.all([onStoreCart(), onStoreSample()]);
          onHideModal();
          window.location.reload();
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);

  return { register, errors, isPending, onSubmitFn };
};
