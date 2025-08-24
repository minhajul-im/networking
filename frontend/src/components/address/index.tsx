import { Button } from "@/components/ui/button";
import { InputField } from "@/components/common/input-field";
import { SelectField } from "@/components/common/select-filed";
import { CreateAddressType } from "@/schemas/address.schema";
import { AddressFormProps } from "@/types/address.type";
import { Textarea } from "@/components/ui/textarea";
import { useTranslations } from "next-intl";
import { getCities } from "@/helper/helper";

export const AddressForm = ({
  errors,
  control,
  isPending,
  onClose,
  register,
  onSubmitFn,
}: AddressFormProps) => {
  const t = useTranslations("Address");

  const cities = getCities(t);

  return (
    <form onSubmit={onSubmitFn}>
      <div className="flex flex-col gap-4 mx-1">
        <div>
          <InputField
            label={t("form.labels.fullName")}
            type="text"
            required={true}
            placeholder={t("form.placeholders.fullName")}
            error={errors?.fullName?.message && t(errors?.fullName?.message)}
            {...register("fullName")}
          />
        </div>
        <div>
          <InputField
            label={t("form.labels.contact")}
            type="text"
            required={true}
            placeholder={t("form.placeholders.contact")}
            error={errors?.contact?.message && t(errors?.contact?.message)}
            {...register("contact")}
          />
        </div>
        <div>
          <SelectField<CreateAddressType>
            name="city"
            label={t("form.labels.city")}
            control={control}
            options={cities}
            error={errors?.city?.message && t(errors?.city?.message)}
            required={true}
          />
        </div>
        <div>
          <Textarea
            label={t("form.labels.address")}
            required={true}
            placeholder={t("form.placeholders.address")}
            error={errors?.address?.message && t(errors?.address?.message)}
            {...register("address")}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-4">
        <Button
          onClick={onClose}
          variant="outline"
          isLoading={isPending}
          disabled={isPending}
          type="button">
          {t("form.buttons.cancel")}
        </Button>
        <Button isLoading={isPending} disabled={isPending} type="submit">
          {t("form.buttons.submit")}
        </Button>
      </div>
    </form>
  );
};
