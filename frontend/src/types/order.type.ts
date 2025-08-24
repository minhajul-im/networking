import { AddressType } from "./address.type";
import { UserType } from "./user.type";

interface Image {
  imageUrl: string;
}

interface Product {
  title: string;
  price: number;
  discountPrice?: number;
  pis?: number;
  packet?: number;
  images: Image[];
}

interface Sample {
  title: string;
  price: number;
  images: Image[];
}

export interface OrderItemType {
  id: number;
  priceAtPurchase: number;
  product: Product | null;
  sample: Sample | null;
}

export interface OrderType {
  id: number;
  orderId: string;
  userId: number;
  shippingAddressId: number;
  promoCodeId: number | null;
  totalAmount: number;
  paymentType: string | null;
  paymentNumber: string | null;
  transactionId: string | null;
  totalDiscount: number;
  couponDiscount: number;
  paymentStatus: string;
  deliveryFee: number;
  deliveryStatus: string;
  orderStatus: string;
  notes: string | null;
  orderDate: string;
  orderItem: OrderItemType[];
  shippingAddress: AddressType;
  user: UserType;
}
