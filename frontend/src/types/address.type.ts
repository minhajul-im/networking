import { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { ApiResponseWithArray } from "./api.response.type";
import { ModalShowType } from "./common.type";
import { CreateAddressType } from "@/schemas/address.schema";

export interface AddressType {
  id: number;
  userId: number;
  fullName: string;
  contact: string;
  city: number;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AddressResType {
  token?: string;
  address: AddressType;
}

export interface AddressListProps {
  addressList: ApiResponseWithArray<AddressType>;
  isLoading: boolean;
  onShowModal: ModalShowType;
}

export interface AddressFormProps {
  onSubmitFn: () => void;
  errors: FieldErrors<CreateAddressType>;
  register: UseFormRegister<CreateAddressType>;
  onClose: () => void;
  control: Control<CreateAddressType>;
  isPending: boolean;
}

export interface AddressFiltersType {
  search?: string;
}
