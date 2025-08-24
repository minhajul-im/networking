import { FieldErrors, UseFormRegister } from "react-hook-form";
import { ApiResponseWithArray } from "./api.response.type";
import { ModalShowType } from "./common.type";

export interface CategoryStore {
  categoryName: string;
}

export interface CategoryType {
  id: number;
  categoryName: string;
  totalProducts?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryListProps {
  categoryList: ApiResponseWithArray<CategoryType>;
  isLoading: boolean;
  onShowModal: ModalShowType;
}

export interface CategoryFormProps {
  onSubmitFn: () => void;
  errors: FieldErrors<CategoryStore>;
  register: UseFormRegister<CategoryStore>;
  onClose: () => void;
  isPending: boolean;
}
