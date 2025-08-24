import { FieldErrors, UseFormRegister } from "react-hook-form";
import { ApiResponseWithArray } from "./api.response.type";
import { ModalShowType } from "./common.type";
import { SiteStateType } from "./settings.type";

export interface BrandType {
  id: number;
  brandName: string;
  brandThumbnail?: string;
  videoUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandUpdateType {
  id: number;
  brandName: string;
  videoUrl?: string;
  brandThumbnail?: string;
}

export type BrandStateType = { preview?: string; file?: File } | null;
export interface AddBrandProps {
  onClose: () => void;
}
export interface UpdateBrandProps {
  onClose: () => void;
  brand: BrandUpdateType;
}

export interface VideoUploadProps {
  video: BrandStateType;
  setVideo: (video: { preview?: string; file?: File } | null) => void;
}

export interface BrandFormValues {
  brandName: string;
}
export interface BrandFormProps {
  onSubmitFn: () => void;
  errors: FieldErrors<BrandFormValues>;
  register: UseFormRegister<BrandFormValues>;
  video: BrandStateType;
  setVideo: (video: BrandStateType) => void;
  onClose: () => void;
  isPending: boolean;
  images: SiteStateType;
  onDeleteFile: (type: "logo" | "favicon" | "brandThumbnail") => void;
  setFileInputRef: (el: HTMLInputElement | null, index: number) => void;
  onUploadFile: (
    event: React.ChangeEvent<HTMLInputElement>,
    type: "logo" | "favicon" | "brandThumbnail"
  ) => void;
}

export interface BrandListProps {
  brandList: ApiResponseWithArray<BrandType>;
  isLoading: boolean;
  onShowModal: ModalShowType;
}
