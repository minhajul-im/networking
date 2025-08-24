import { ReactNode } from "react";

export interface PaymentMethod {
  id: number;
  value: string;
  icon: ReactNode;
  fee: string;
}

export interface BDPaymentType {
  paymentNumber: string;
  transactionId: string;
}
