import { ProductType } from "./product.type";

export interface CartItem {
  id: number;
  productId: number;
  packet: number;
  isDeliveryFree: boolean;
  title: string;
  quantity: number;
  image: string;
  price: number;
  discountPrice: number;
}

export interface CartStateType {
  items: CartItem[];
}

export interface CartType {
  id: number;
  quantity: number;
  productId: number;
  userId: number;
  createdAt: Date;
  updatedAt: Date;
  product: ProductType;
}
