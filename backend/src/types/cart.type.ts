import { ProductItem } from "./product.type";

export interface CartAddType {
  quantity: number;
  productId: number;
  userId: number;
}

export interface CartType {
  id: number;
  quantity: number;
  productId: number;
  userId: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: number;
  quantity: number;
  productId: number;
  userId: number;
  createdAt: string | Date;
  updatedAt: string | Date;
  product: ProductItem;
}
