import { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import {
  ApiResponseWithArray,
  ApiResponseWithObject,
} from "./api.response.type";
import { ModalShowType } from "./common.type";
import { StoreSampleType } from "@/schemas/sample.schema";
import { ProductWithTitleType } from "./home.type";

export type ImageFile = { preview: string; file?: File } | null;

export interface ImageUploadProps {
  images: ImageFile[];
  setImages: (images: ImageFile[]) => void;
  maxImages?: number;
  disabled?: boolean;
}
export interface SampleFormProps {
  errors: FieldErrors<StoreSampleType>;
  control: Control<StoreSampleType>;
  register: UseFormRegister<StoreSampleType>;
  images: ImageFile[];
  setImages: React.Dispatch<React.SetStateAction<ImageFile[]>>;
  onSubmitFn: () => void;
  isPending: boolean;
}

export interface SampleType {
  id: number;
  categoryId: number;
  brandId: number;
  pis: number;
  type: string;
  limitTitle: string;
  limitDescription: string;
  price: number;
  title: string;
  description: string;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
  category: string;
  brand: string;
  createdAt: string;
  updatedAt: string;
  images: string[] | [];
}

interface ImageSampleType {
  imageUrl: string;
  id: number;
}
export interface AdminSampleType {
  id: number;
  categoryId: number;
  brandId: number;
  pis: number;
  type: string;
  limitTitle: string;
  limitDescription: string;
  price: number;
  title: string;
  description: string;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
  category: string;
  brand: string;
  createdAt: string;
  updatedAt: string;
  images: ImageSampleType[] | [];
}

export interface SampleIdResType {
  sample: SampleType;
  products: ProductWithTitleType[];
}
export type ApiResponseWithSample = ApiResponseWithObject<SampleIdResType>;

export interface SampleCartWithSample {
  id: number;
  quantity: number;
  sampleId: number;
  userId: number;
  price: number;
  createdAt: string;
  updatedAt: string;
  sample: SampleType;
}

export interface SampleCartType {
  id: number;
  sampleId: number;
  type: string;
  limitTitle: string;
  limitDescription: string;
  isDelivery: boolean;
  price: number;
  title: string;
  quantity: number;
  image: string;
}

export interface SampleStateType {
  items: SampleCartType[];
}

export interface SampleListProps {
  sampleList: ApiResponseWithArray<AdminSampleType>;
  isLoading: boolean;
  onShowModal: ModalShowType;
  onToggleDelivery?: (productId: number, currentStatus: boolean) => void;
}

export interface SampleListResponse {
  data: SampleType[];
  message: string;
}

export interface DeliveryStatus {
  isDelivery: boolean;
}
export interface DeliveryStatusType {
  data: DeliveryStatus;
  id?: number;
}
