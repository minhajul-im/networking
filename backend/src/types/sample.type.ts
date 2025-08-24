import { StoreSampleType } from "../schemas/sample.schema";

export interface SampleType extends StoreSampleType {
  type: string;
}

interface Brand {
  brandName: string;
}

interface Category {
  categoryName: string;
}

interface Image {
  imageUrl: string;
}

export interface SampleItemType {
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
  createdAt: string | Date;
  updatedAt: string | Date;
  images: Image[] | [];
  brand: Brand;
  category: Category;
}
