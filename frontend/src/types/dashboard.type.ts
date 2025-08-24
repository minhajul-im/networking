export interface DashboardOrderType {
  id: number;
  orderId: string;
  totalAmount: number;
  orderDate: Date | string;
  paymentStatus: string;
  orderStatus: string;
  deliveryStatus: string;
}

export interface SalesPeriodType {
  count: number;
  amount: number;
}

export interface SalesDataType {
  today: SalesPeriodType;
  thisMonth: SalesPeriodType;
  lastMonth: SalesPeriodType;
}
export interface SummaryType {
  today: number;
  thisMonth: number;
  lastMonth: number;
}

export interface CardDataType {
  users: number;
  products: number;
  orders: number;
  totalRevenue: number;
}

export interface DashboardResponseType {
  card: CardDataType;
  recentOrders: DashboardOrderType[];
  salesData: SalesDataType;
}
