"use client";

import React from "react";
import { Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TableLoadingNoData } from "@/components/common/table-loading-no-data";
import { NoDataFound } from "@/components/common/no-data-found";
import { Loading } from "@/components/common/loading";
import { ModalShowType } from "@/types/common.type";
import { formatDateString } from "@/helper/helper";
import { CopyButton } from "@/components/common/copy-button";
import { OrderType } from "@/types/order.type";
import {
  useGetOrders,
  useAdminStatusOrder,
} from "@/controllers/admin-order.controller";
import { OrderFilter } from "./filter";

interface Props {
  onShowModal: ModalShowType;
}

export const OrderList = ({ onShowModal }: Props) => {
  const { isPending, onSubmitFn } = useAdminStatusOrder();

  const {
    orders,
    isLoading,
    onReset,
    onSearch,
    onNextPage,
    onPrevPage,
    pagination,
  } = useGetOrders();

  return (
    <section>
      <OrderFilter onReset={onReset} onSearch={onSearch} />
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>#</TableHead>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Item</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Order Status</TableHead>
              <TableHead>Delivery Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableLoadingNoData colSpan={11}>
                <Loading />
              </TableLoadingNoData>
            ) : orders && orders?.length > 0 ? (
              orders?.map((order: OrderType, index: number) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{`#${
                    index + 1
                  }`}</TableCell>
                  <TableCell className="font-medium">
                    <div className="flex items-center">
                      <span className="font-medium">{order.orderId}</span>
                      <CopyButton id={order.orderId} />
                    </div>
                  </TableCell>
                  <TableCell>{formatDateString(order.orderDate)}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div
                        role="button"
                        onClick={() =>
                          onShowModal(
                            "USER",
                            `${order.shippingAddress.fullName}'s shipping address`,
                            "max-w-2xl",
                            order?.shippingAddress
                          )
                        }
                        className="font-medium cursor-pointer hover:underline">
                        {order.shippingAddress.fullName}
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-muted-foreground">
                          {order.shippingAddress.contact}
                        </p>
                        <CopyButton
                          className="size-6"
                          id={order.shippingAddress.contact}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div
                      className="font-medium cursor-pointer hover:underline"
                      role="button"
                      onClick={() =>
                        onShowModal(
                          "ITEM",
                          order?.orderId,
                          "max-w-2xl",
                          order?.orderItem
                        )
                      }>
                      {order.orderItem.length}{" "}
                      {order.orderItem.length > 1 ? "Items" : "Item"}
                    </div>
                  </TableCell>
                  <TableCell>{`৳ ${order.totalAmount}`}</TableCell>
                  <TableCell>{order.paymentType}</TableCell>
                  <TableCell>
                    <Select
                      value={order.paymentStatus}
                      disabled={isPending}
                      onValueChange={(val) =>
                        onSubmitFn(order.id, { paymentStatus: val })
                      }>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PENDING">Pending</SelectItem>
                        <SelectItem value="PAID">Paid</SelectItem>
                        <SelectItem value="FAILED">Failed</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.orderStatus}
                      disabled={isPending}
                      onValueChange={(val) =>
                        onSubmitFn(order.id, { orderStatus: val })
                      }>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PROCESSING">Processing</SelectItem>
                        <SelectItem value="CONFIRMED">Confirmed</SelectItem>
                        <SelectItem value="CANCELLED">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      value={order.deliveryStatus}
                      disabled={isPending}
                      onValueChange={(val) =>
                        onSubmitFn(order.id, { deliveryStatus: val })
                      }>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PROCESSING">Processing</SelectItem>
                        <SelectItem value="PENDING">Pending</SelectItem>
                        <SelectItem value="ON_WAY">On Way</SelectItem>
                        <SelectItem value="DELIVERED">Delivered</SelectItem>
                        <SelectItem value="RETURNED">Returned</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        onClick={() =>
                          onShowModal(
                            "DELETE",
                            order?.orderId,
                            "max-w-xl",
                            order.id
                          )
                        }
                        variant="ghost"
                        className="text-destructive hover:text-destructive/70">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableLoadingNoData colSpan={11}>
                <NoDataFound
                  title="No Orders Found"
                  description="No orders are available at the moment."
                />
              </TableLoadingNoData>
            )}
          </TableBody>
          {orders && orders?.length > 0 && (
            <TableFooter>
              <TableRow>
                <TableCell colSpan={10} className="font-bold">
                  Total Orders
                </TableCell>
                <TableCell className="font-bold text-end">
                  {orders?.length}
                </TableCell>
              </TableRow>
            </TableFooter>
          )}
        </Table>
      </Card>

      {pagination && orders && orders?.length > 0 && (
        <div className="flex items-center justify-between px-4 py-2">
          <div className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages} (Total:{" "}
            {pagination.total} orders)
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onPrevPage}
              disabled={pagination.page <= 1}>
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onNextPage}
              disabled={pagination.page >= pagination.totalPages}>
              Next
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};
