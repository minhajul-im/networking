import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { NoDataFound } from "@/components/common/no-data-found";
import Link from "next/link";

interface OrderType {
  id: number;
  orderId: string;
  totalAmount: number;
  orderDate: string;
  paymentStatus: keyof typeof statusBadgeVariants;
  orderStatus: keyof typeof statusBadgeVariants;
  deliveryStatus: keyof typeof statusBadgeVariants;
}

const statusBadgeVariants = {
  PENDING:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-400",
  PAID: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-400",
  PROCESSING:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400",
  CONFIRMED:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-400",
  CANCELLED: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400",
  DELIVERED:
    "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400",
} as const;

export const RecentOrdersTable = ({ orders }: { orders: OrderType[] }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <Card className="mt-6">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-medium">Recent Orders</CardTitle>
        <Link href={"/admin/orders"}>
          <Button variant="ghost" size="sm" className="text-primary">
            View All
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Delivery</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders && orders?.length > 0 ? (
              orders?.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">
                    <span className="text-primary">{order.orderId}</span>
                  </TableCell>
                  <TableCell>{formatDate(order.orderDate)}</TableCell>
                  <TableCell>৳{order.totalAmount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={statusBadgeVariants[order.paymentStatus]}>
                      {order.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusBadgeVariants[order.orderStatus]}>
                      {order.orderStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={statusBadgeVariants[order.deliveryStatus]}>
                      {order.deliveryStatus}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableLoadingNoData colSpan={6}>
                <NoDataFound
                  title="No orders found"
                  description="When you place an order, it will appear here."
                />
              </TableLoadingNoData>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
