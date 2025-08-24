import { Button } from "@/components/ui/button";
import { InputField } from "@/components/common/input-field";
import { ProductConfigFormProps } from "@/types/product-config";

export const AddEditProductConfig = ({
  onSubmitFn,
  errors,
  register,
  onClose,
  isPending,
}: ProductConfigFormProps) => {
  return (
    <form onSubmit={onSubmitFn}>
      <div className="mx-2 mt-4">
        <InputField
          label="Product Heading"
          type="text"
          required={true}
          placeholder="Enter Product Heading"
          error={errors?.title?.message}
          {...register("title")}
        />
      </div>
      <div className="mx-2 mt-4">
        <InputField
          label="Pis By Filters"
          type="number"
          required={true}
          placeholder="Enter Product Pis By Filters"
          error={errors?.pis?.message}
          {...register("pis", { valueAsNumber: true })}
        />
      </div>
      <div className="mx-2 mt-4">
        <InputField
          label="Product Limit"
          type="text"
          required={true}
          placeholder="Enter Product Limit"
          error={errors?.limit?.message}
          {...register("limit", { valueAsNumber: true })}
        />
      </div>

      <div className="flex justify-end gap-3 mt-8">
        <Button
          onClick={onClose}
          variant="outline"
          isLoading={isPending}
          disabled={isPending}
          type="button">
          Cancel
        </Button>
        <Button isLoading={isPending} disabled={isPending} type="submit">
          Submit
        </Button>
      </div>
    </form>
  );
};
