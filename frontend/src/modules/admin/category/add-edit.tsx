import { Button } from "@/components/ui/button";
import { InputField } from "@/components/common/input-field";
import { CategoryFormProps } from "@/types/category.type";

export const AddEditCategory = ({
  onSubmitFn,
  errors,
  register,
  onClose,
  isPending,
}: CategoryFormProps) => {
  return (
    <form onSubmit={onSubmitFn}>
      <div className="mx-2 mt-4">
        <InputField
          label="Category Name"
          type="text"
          required={true}
          placeholder="Enter category name"
          error={errors?.categoryName?.message}
          {...register("categoryName")}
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
