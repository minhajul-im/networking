import { Button } from "@/components/ui/button";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-filed";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { PromoCodeFormProps } from "@/types/promo.type";
import { PromoCodeSchemaType } from "@/schemas/promo.schema";
import { discountTypeOptions } from "@/constant";
import { SelectDateTime } from "./date";
import { Controller } from "react-hook-form";

export const PromoCodeForm = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  control,
  errors,
  register,
  isLoading,
  onSubmitFn,
}: PromoCodeFormProps) => {
  return (
    <form onSubmit={onSubmitFn}>
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="Title"
            type="text"
            required={true}
            placeholder="Summer Sale 2025"
            error={errors.title?.message}
            {...register("title")}
          />
          <InputField
            label="Promo Code"
            type="text"
            required={true}
            placeholder="SUMMER25"
            error={errors.code?.message}
            {...register("code")}
          />

          <div>
            <SelectField<PromoCodeSchemaType>
              name="discountType"
              label="Discount Type"
              control={control}
              options={discountTypeOptions}
              required={true}
              error={errors.discountType?.message}
            />
          </div>

          <InputField
            label="Discount Value"
            type="number"
            required={true}
            placeholder="30"
            error={errors.discountValue?.message}
            {...register("discountValue", { valueAsNumber: true })}
          />

          <div className="flex flex-col gap-1">
            <Label htmlFor="startDate">
              Start Date
              <span className="text-red-500 -ml-0.5">*</span>
            </Label>
            <SelectDateTime date={startDate} setDate={setStartDate} />
          </div>
          <div className="flex flex-col gap-1">
            <Label htmlFor="startDate">
              End Date
              <span className="text-red-500 -ml-0.5">*</span>
            </Label>
            <SelectDateTime date={endDate} setDate={setEndDate} />
          </div>

          <InputField
            label="Minimum Order Amount"
            type="number"
            placeholder="0"
            error={errors.minOrderAmount?.message}
            {...register("minOrderAmount", { valueAsNumber: true })}
          />

          <InputField
            label="Maximum Uses"
            type="number"
            required={true}
            placeholder="500"
            error={errors.maxUses?.message}
            {...register("maxUses", { valueAsNumber: true })}
          />

          <Controller
            name="isActive"
            control={control}
            render={({ field }) => (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                <Label htmlFor="isActive">Is Active Promo Code?</Label>
              </div>
            )}
          />
        </div>

        <div className="flex justify-end gap-3">
          <Button type="submit" isLoading={isLoading} disabled={isLoading}>
            Submit
          </Button>
        </div>
      </Card>
    </form>
  );
};
