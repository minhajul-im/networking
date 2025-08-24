import { useDeleteDistributorMutation } from "@/api/hooks/distributor/use-delete-distributor.mutation";
import { useGetDistributorMutation } from "@/api/hooks/distributor/use-get-distributor.mutation";
import { useStatusDistributorMutation } from "@/api/hooks/distributor/use-status-distributor.mutation";
import { useStoreDistributorMutation } from "@/api/hooks/distributor/use-store-distributor.mutation";
import { useUpdateDistributorMutation } from "@/api/hooks/distributor/use-update-distributor.mutation";
import { statusOptions, typeOptions } from "@/constant";
import { getLabelToValue, getValueToLabel } from "@/helper/helper";
import {
  distributorSchema,
  DistributorSchemaType,
} from "@/schemas/distributor.schema";

import {
  ApiResponseSuccess,
  ApiResponseWithObject,
} from "@/types/api.response.type";
import {
  DistributorFilterType,
  DistributorStatusType,
  DistributorType,
} from "@/types/distributor.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useGetAdminDistributor = () => {
  const [filters, setFilters] = useState<DistributorFilterType>({});
  const { isLoading, data } = useGetDistributorMutation(filters);
  const onSearch = (text?: string) => {
    if (!text && !text?.trim()) return;
    setFilters((prev: DistributorFilterType) => ({
      ...prev,
      search: text?.trim() || undefined,
    }));
  };

  const onReset = () => {
    setFilters({});
  };

  return {
    isLoading,
    data,
    onReset,
    onSearch,
    setFilters,
  };
};

export const useStoreDistributor = (onClose: () => void) => {
  const { mutate, isPending } = useStoreDistributorMutation();

  const form = useForm<DistributorSchemaType>({
    resolver: zodResolver(distributorSchema),
  });

  const submitFn = (formData: DistributorSchemaType) => {
    const data = {
      ...formData,
      type: getValueToLabel(formData.type, typeOptions),
      status: getValueToLabel(formData.status, statusOptions),
    };

    mutate(data, {
      onSuccess: (res: ApiResponseWithObject<DistributorType>) => {
        if (res?.status) {
          onClose();
          toast.success(res.message);
          form.reset();
        }
      },
    });
  };

  const onSubmitFn = form.handleSubmit(submitFn);

  return {
    storeLoading: isPending,
    storeErrors: form.formState.errors,
    storeControl: form.control,
    storeRegister: form.register,
    onStoreSubmitFn: onSubmitFn,
  };
};

export const useUpdateDistributor = (
  onClose: () => void,
  distributor?: DistributorType
) => {
  const { mutate, isPending } = useUpdateDistributorMutation();

  const form = useForm<DistributorSchemaType>({
    resolver: zodResolver(distributorSchema),
  });

  useEffect(() => {
    if (distributor) {
      setTimeout(() => {
        form.setValue("name", distributor.name);
        form.setValue("phone", distributor.phone);
        form.setValue("address", distributor.address);
        form.setValue("thana", distributor.thana);
        form.setValue("district", distributor.district);
        form.setValue("type", getLabelToValue(distributor.type, typeOptions));
        form.setValue(
          "status",
          getLabelToValue(distributor.status, statusOptions)
        );
      }, 0);
    }
  }, [distributor, form]);

  const submitFn = (formData: DistributorSchemaType) => {
    const data = {
      ...formData,
      type: getValueToLabel(formData.type, typeOptions),
      status: getValueToLabel(formData.status, statusOptions),
    };

    mutate(
      { id: distributor?.id as number, data },
      {
        onSuccess: (res: ApiResponseWithObject<DistributorType>) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
            form.reset();
          }
        },
      }
    );
  };

  const onSubmitFn = form.handleSubmit(submitFn);

  return {
    updateLoading: isPending,
    updateErrors: form.formState.errors,
    updateControl: form.control,
    updateRegister: form.register,
    onUpdateSubmitFn: onSubmitFn,
  };
};

export const useStatusDistributor = () => {
  const { mutate, isPending } = useStatusDistributorMutation();

  const onSubmitFn = (id: number, data: DistributorStatusType) => {
    if (Object.keys(data)?.length === 0) return;

    mutate(
      { id, data },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            toast.success(res.message);
          }
        },
      }
    );
  };

  return {
    isPending,
    onSubmitFn,
  };
};

export const useDeleteDistributor = (onClose: () => void) => {
  const { mutate, isPending } = useDeleteDistributorMutation();

  const onDeleteFn = (id: number) => {
    mutate(
      { id },
      {
        onSuccess: (res: ApiResponseSuccess) => {
          if (res?.status) {
            onClose();
            toast.success(res.message);
          }
        },
      }
    );
  };

  return { isPending, onDeleteFn };
};
