import { useAdminProfileMutation } from "@/api/hooks/admin/use-admin-profile.mutation";
import { useUpdateAdminProfileMutation } from "@/api/hooks/admin/use-update-admin-profile.mutation";
import {
  getLocalStorage,
  removeLocalStorage,
  setLocalStorage,
} from "@/helper/helper";
import {
  AdminUpdateSchema,
  AdminUpdateSchemaType,
} from "@/schemas/admin.schema";
import { AdminAuthData } from "@/types/admin.type";
import { ApiResponseWithObject } from "@/types/api.response.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useGetAdminProfile = () => {
  const token = getLocalStorage("admin_token");

  const { data, isLoading } = useAdminProfileMutation(token as string);
  return { data, isLoading };
};

export const useAdminUpdateProfile = () => {
  const { isLoading, data } = useGetAdminProfile();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminUpdateSchemaType>({
    resolver: zodResolver(AdminUpdateSchema),
    defaultValues: {
      name: data?.data?.name || "",
      email: data?.data?.email || "",
      currentPassword: "",
      newPassword: "",
    },
  });

  useEffect(() => {
    if (!isLoading && data) {
      reset({
        name: data?.data?.name || "",
        email: data?.data?.email || "",
      });
    }
  }, [isLoading, data, reset]);

  const { mutate, isPending } = useUpdateAdminProfileMutation();

  const submitFn = (data: AdminUpdateSchemaType) => {
    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<AdminAuthData>) => {
        if (res?.status) {
          if (res?.data?.token) {
            removeLocalStorage("admin_token");
            setLocalStorage("admin_token", res?.data?.token);
            reset();
          }
          toast.success(res.message);
        }
      },
    });
  };

  const onSubmitFn = handleSubmit(submitFn);
  return {
    errors,
    onSubmitFn,
    register,
    isPending,
  };
};
