import { useDeleteAddressMutation } from "@/api/hooks/address/use-delete-address.mutation";
import { useGetUserAddressMutation } from "@/api/hooks/address/use-get-user-address.mutation";
import { useStoreAddressMutation } from "@/api/hooks/address/use-store-address.mutation";
import { useUpdateAddressMutation } from "@/api/hooks/address/use-update-address.mutation";
import { removeLocalStorage, setLocalStorage } from "@/helper/helper";
import { AddressSchema, AddressSchemaType } from "@/schemas/address.schema";
import { AddressResType, AddressType } from "@/types/address.type";
import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useStoreCart } from "./user-cart.controller";
import { useStoreSampleCart } from "./user-sample.controller";
import { useAuth } from "@/layouts/front-store/provider/auth";

export const useGetUserAddress = (onSelect: (address: AddressType) => void) => {
  const { token } = useAuth();

  const { isLoading, data } = useGetUserAddressMutation(token as string);

  useEffect(() => {
    if (!isLoading && data && data?.data && data?.data?.length > 0) {
      onSelect(data?.data?.[0]);
    }
  }, [isLoading, data, onSelect]);

  return { isLoading, data };
};

export const useUserStoreUpdateAddress = (
  onClose: () => void,
  address?: AddressType
) => {
  const { setToken } = useAuth();
  const t = useTranslations("Address");

  const { onStoreCart } = useStoreCart();
  const { onStoreSample } = useStoreSampleCart();
  const { mutate, isPending: storeLoading } = useStoreAddressMutation();
  const { mutate: updateHook, isPending } = useUpdateAddressMutation();

  const form = useForm<AddressSchemaType>({
    resolver: zodResolver(AddressSchema),
  });

  useEffect(() => {
    if (address) {
      const timer = setTimeout(() => {
        form.reset({
          fullName: address.fullName,
          address: address.address,
          contact: address.contact,
          city: address.city,
        });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [address, form]);

  const submitFn = (data: AddressSchemaType) => {
    if (address) {
      updateHook(
        { id: address.id, data },
        {
          onSuccess: (res: ApiResponseWithObject<AddressResType>) => {
            if (res?.status) {
              onClose();
              toast.success(t("toast.edit_success"));
            }
          },
        }
      );
    } else {
      mutate(data, {
        onSuccess: async (res: ApiResponseWithObject<AddressResType>) => {
          if (res?.status) {
            if (res?.data?.token) {
              removeLocalStorage("admin_token");
              setToken(res?.data?.token);
              setLocalStorage("token", res?.data?.token);
              await Promise.all([onStoreCart(), onStoreSample()]);
            }
            onClose();
            toast.success(t("toast.create_success"));
            form.reset();
          }
        },
      });
    }
  };

  const onSubmitFn = form.handleSubmit(submitFn);

  return {
    isPending: address ? isPending : storeLoading,
    onSubmitFn,
    errors: form.formState.errors,
    register: form.register,
    control: form.control,
  };
};

export const useUserDeleteAddress = (onClose: () => void) => {
  const t = useTranslations("Address");
  const { mutate, isPending } = useDeleteAddressMutation();

  const onDeleteFn = (id: number) => {
    mutate(
      { id },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            onClose();
            toast.success(t("toast.delete_success"));
          }
        },
      }
    );
  };

  return { deleteLoading: isPending, onDeleteFn };
};
