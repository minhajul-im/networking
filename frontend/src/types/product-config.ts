import { ProductConfigSchemaType } from "@/schemas/product-config.schema";
import { FieldErrors, UseFormRegister } from "react-hook-form";

export interface ProductConfigType {
  id: number;
  title: string;
  pis: number;
  limit: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductConfigFormProps {
  onSubmitFn: () => void;
  errors: FieldErrors<ProductConfigSchemaType>;
  register: UseFormRegister<ProductConfigSchemaType>;
  onClose: () => void;
  isPending: boolean;
}
