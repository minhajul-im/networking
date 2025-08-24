import { StoreProductType } from "@/schemas/product.schema";
import { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import {
  ApiResponseWithArray,
  ApiResponseWithObject,
} from "./api.response.type";
import { ModalShowType } from "./common.type";

export type ImageFile = {
  preview: string;
  id?: number;
  isExisting?: boolean;
  file?: File;
} | null;

export interface ImageUploadProps {
  images: ImageFile[];
  setImages: React.Dispatch<React.SetStateAction<ImageFile[]>>;
  maxImages?: number;
  disabled?: boolean;
}

export interface ProductInput {
  categoryId: number;
  brandId: number;
  title: string;
  description: string;
  SKU: string;
  price: number;
  discountPrice?: number | null;
  quantityInStock: number;
  metaTitle: string;
  isDelivery?: boolean;
  metaDescription: string;
}

export interface ProductFormProps {
  errors: FieldErrors<StoreProductType>;
  control: Control<StoreProductType>;
  register: UseFormRegister<StoreProductType>;
  images: ImageFile[];
  setImages: React.Dispatch<React.SetStateAction<ImageFile[]>>;
  onSubmitFn: () => void;
  isPending: boolean;
}

export interface Product {
  id: number;
  pis: number;
  packet: number;
  categoryId: number;
  brandId: number;
  title: string;
  description: string;
  SKU: string;
  price: number;
  discountPrice: number | null;
  quantityInStock: number;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductType {
  id: number;
  pis: number;
  packet: number;
  categoryId: number;
  brandId: number;
  category: string;
  brand: string;
  title: string;
  description: string;
  price: number;
  discountPrice: number;
  quantityInStock: number;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
  createdAt: string;
  updatedAt: string;
  images: string[] | [];
  video?: string | null;
}

export interface ProductTypeAdmin {
  id: number;
  pis: number;
  packet: number;
  categoryId: number;
  brandId: number;
  category: string;
  brand: string;
  title: string;
  description: string;
  price: number;
  discountPrice: number;
  quantityInStock: number;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
  createdAt: string;
  updatedAt: string;
  images: ImageProductType[] | [];
  video?: string | null;
}

interface ImageProductType {
  imageUrl: string;
  id: number;
}

export interface ProductIdResponse {
  product: ProductType;
  products: ProductType[];
}

export type ProductTypeWithIdResponse =
  ApiResponseWithObject<ProductIdResponse>;

export interface ProductListResponse {
  data: ProductType[];
  message: string;
}

export interface ProductListProps {
  productList: ApiResponseWithArray<ProductTypeAdmin>;
  isLoading: boolean;
  onShowModal: ModalShowType;
  onToggleDelivery?: (productId: number, currentStatus: boolean) => void;
}

export interface DeliveryStatus {
  isDelivery: boolean;
}
export interface DeliveryStatusType {
  data: DeliveryStatus;
  id?: number;
}

export interface ProductSearchType {
  search?: string;
}
