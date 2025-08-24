import { DistributorSchemaType } from "@/schemas/distributor.schema";
import { Control, FieldErrors, UseFormRegister } from "react-hook-form";

export interface AddEditDistributorProps {
  onSubmitFn: (e: React.FormEvent) => void;
  errors: FieldErrors<DistributorSchemaType>;
  register: UseFormRegister<DistributorSchemaType>;
  control: Control<DistributorSchemaType>;
  onClose: () => void;
  isPending: boolean;
}

export interface DistributorStoreType {
  name: string;
  phone: string;
  address: string;
  thana: string;
  district: string;
  type: string;
  status: string;
}

export interface DistributorStatusType {
  type?: string;
  status?: string;
}

export interface DistributorType {
  id: number;
  uniqueId: string;
  name: string;
  phone: string;
  address: string;
  type: string;
  thana: string;
  district: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface DistributorFilterType {
  type?: string;
  status?: string;
  search?: string;
}
