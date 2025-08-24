import { Button } from "@/components/ui/button";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-filed";
import { statusOptions, typeOptions } from "@/constant";
import { DistributorSchemaType } from "@/schemas/distributor.schema";
import { AddEditDistributorProps } from "@/types/distributor.type";

export const AddEditDistributor = ({
  onSubmitFn,
  errors,
  register,
  control,
  onClose,
  isPending,
}: AddEditDistributorProps) => {
  return (
    <form onSubmit={onSubmitFn} className="space-y-4">
      <div className="mx-2">
        <InputField
          label="Name"
          type="text"
          required={true}
          placeholder="Enter distributor name"
          error={errors?.name?.message}
          {...register("name")}
          className="w-full"
        />
      </div>
      <div className="mx-2">
        <InputField
          label="Phone"
          type="text"
          required={true}
          placeholder="Enter phone number"
          error={errors?.phone?.message}
          {...register("phone")}
          className="w-full"
        />
      </div>
      <div className="mx-2">
        <InputField
          label="Address"
          type="text"
          required={true}
          placeholder="Enter address"
          error={errors?.address?.message}
          {...register("address")}
          className="w-full"
        />
      </div>
      <div className="mx-2">
        <InputField
          label="Thana"
          type="text"
          required={true}
          placeholder="Enter thana"
          error={errors?.thana?.message}
          {...register("thana")}
          className="w-full"
        />
      </div>
      <div className="mx-2">
        <InputField
          label="District"
          type="text"
          required={true}
          placeholder="Enter district"
          error={errors?.district?.message}
          {...register("district")}
          className="w-full"
        />
      </div>
      <div className="mx-2 flex items-center space-x-4">
        <div className="flex-1">
          <SelectField<DistributorSchemaType>
            name="type"
            label="Type"
            control={control}
            options={typeOptions}
            required={true}
            error={errors.type?.message}
          />
        </div>
        <div className="flex-1">
          <SelectField<DistributorSchemaType>
            name="status"
            label="Status"
            control={control}
            options={statusOptions}
            required={true}
            error={errors.status?.message}
          />
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-8 mx-2">
        <Button
          onClick={onClose}
          variant="outline"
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
