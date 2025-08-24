import { PromoCodeSchemaType } from "@/schemas/promo.schema";
import { ApiResponseWithArray } from "./api.response.type";
import { ModalShowType } from "./common.type";
import { Control, FieldErrors, UseFormRegister } from "react-hook-form";

export interface PromoCodeUseType {
  id: number;
  code: string;
  title: string;
  discountType: "Flat Amount" | "Percentage";
  totalDiscount: number;
  totalAmount: number;
  afterDiscountAmount: number;
  validUntil: string;
}

export interface PromoCodeType {
  id: number;
  code: string;
  title: string;
  discountType: number;
  discountValue: number;
  startDate: Date;
  endDate: Date;
  minOrderAmount: number;
  maxUses: number;
  configId: number;
  currentUses: number;
  isActive: boolean;
}

export interface PromoCodeListProps {
  promoCodeList: ApiResponseWithArray<PromoCodeType>;
  isLoading: boolean;
  onShowModal: ModalShowType;
}

export interface PromoCodeFormProps {
  startDate: Date | undefined;
  setStartDate: (date: Date | undefined) => void;
  endDate: Date | undefined;
  setEndDate: (date: Date | undefined) => void;
  errors: FieldErrors<PromoCodeSchemaType>;
  control: Control<PromoCodeSchemaType>;
  register: UseFormRegister<PromoCodeSchemaType>;
  onSubmitFn: () => void;
  isLoading: boolean;
}
