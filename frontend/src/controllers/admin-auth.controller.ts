import { useAdminSigninMutation } from "@/api/hooks/auth/use-admin-signin.mutation.ts";
import { useAdminSignoutMutation } from "@/api/hooks/auth/use-admin-signout.mutation.ts";
import { removeLocalStorage, setLocalStorage } from "@/helper/helper";
import { signInSchema, SignInSchemaType } from "@/schemas/admin.schema";
import { AdminAuthData } from "@/types/admin.type";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useAdminSignIn = () => {
  const router = useRouter();

  const { mutate: signinHook, isPending } = useAdminSigninMutation();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInSchemaType>({ resolver: zodResolver(signInSchema) });

  const onSubmitFn = (postData: SignInSchemaType) => {
    signinHook(postData, {
      onSuccess: (res: ApiResponseWithObject<AdminAuthData>) => {
        if (res?.status) {
          removeLocalStorage("token");
          setLocalStorage("admin_token", res.data.token);
          reset();
          router.push("/admin/dashboard");
          toast.success(res.message);
        }
      },
    });
  };

  return { register, errors, handleSubmit, isPending, onSubmitFn };
};

export const useAdminSignOut = () => {
  const router = useRouter();

  const { mutate: signinHook, isPending } = useAdminSignoutMutation();

  const onSubmitFn = () => {
    signinHook(undefined, {
      onSuccess: (res: ApiResponseSuccess) => {
        if (res?.status) {
          removeLocalStorage("admin_token");
          toast.success(res.message);
          router.push("/admin/signin");
        }
      },
    });
  };

  return { onSubmitFn, isPending };
};
