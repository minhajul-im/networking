import { OrderSchemaType } from "../schemas/order.schema";

export interface OrderItem {
  productId: number;
  quantity: number;
}

export interface CreateOrderType extends OrderSchemaType {
  userId: number;
}

export interface OrderItemUpload {
  productId: number;
  quantity: number;
  priceAtPurchase: number;
  discountAtPurchase: number | null;
}

export interface OrderUpdate {
  deliveryStatus?: string | null;
  paymentStatus?: string | null;
  orderStatus?: string | null;
}
