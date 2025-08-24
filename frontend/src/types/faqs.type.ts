import { FaqCreateType } from "@/schemas/faqs.schema";
import { FieldErrors, UseFormRegister } from "react-hook-form";

export interface FaqType {
  id: number;
  question: string;
  answer: string;
  createdAt: string;
  updatedAt: string;
}

export interface FaqFormProps {
  onSubmitFn: () => void;
  errors: FieldErrors<FaqCreateType>;
  register: UseFormRegister<FaqCreateType>;
  onClose: () => void;
  isPending: boolean;
}
