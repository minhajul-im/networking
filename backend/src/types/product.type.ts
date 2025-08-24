import { StoreProductType } from "../schemas/product.schema";

export interface ProductStoreType extends StoreProductType {
  type: string;
}

export interface ProductType {
  id?: number;
  categoryId: number;
  brandId: number;
  title: string;
  description: string;
  SKU: string;
  price: number;
  discountPrice?: number | null;
  quantityInStock: number;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
}

interface Image {
  imageUrl: string;
}

interface Video {
  videoUrl: string;
}

interface Brand {
  brandName: string;
}

interface Category {
  categoryName: string;
}

export interface ProductItem {
  id: number;
  categoryId: number;
  brandId: number;
  title: string;
  type: string;
  description: string;
  price: number;
  discountPrice: number | null;
  quantityInStock: number;
  metaTitle: string;
  isDelivery: boolean;
  metaDescription: string;
  createdAt: string | Date;
  updatedAt: string | Date;
  video: Video | null;
  images: Image[] | [];
  brand: Brand;
  category: Category;
}
