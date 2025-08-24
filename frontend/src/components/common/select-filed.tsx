import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SelectOption = {
  value: number;
  label: string;
};

type SelectFieldProps<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  options: SelectOption[];
  required?: boolean;
  error?: string;
  placeholder?: string;
  control: Control<T>;
};

export const SelectField = <T extends FieldValues>({
  name,
  label,
  options,
  required = false,
  error,
  placeholder,
  control,
}: SelectFieldProps<T>) => {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-red-500 -ml-0.5">*</span>}
      </Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            value={field.value?.toString() || ""}
            onValueChange={(value) => field.onChange(Number(value))}>
            <SelectTrigger className="w-full" aria-label={label}>
              <SelectValue placeholder={placeholder || `Select ${label}`} />
            </SelectTrigger>
            <SelectContent className="rounded-lg">
              {options?.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value.toString()}
                  className="rounded-lg">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {error && <span className="text-red-500 text-xs -mt-1">{error}</span>}
    </div>
  );
};
