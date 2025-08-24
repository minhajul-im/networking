import { prisma } from "../lib/prisma";
import {
  OrderFilterType,
  OrderItemSchemaType,
  OrderUpdateType,
} from "../schemas/order.schema";
import { CreateOrderType } from "../types/order.type";
import { v4 as uuidv4 } from "uuid";

export class OrderServices {
  static async generateOrderId(): Promise<string> {
    const date = new Date();
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "");
    const uuid = uuidv4().slice(0, 8);
    return `ORD-${dateStr}-${uuid}`;
  }
  static async create(data: CreateOrderType) {
    const result = await prisma.$transaction(async (tx) => {
      const orderId = await this.generateOrderId();
      const order = await tx.order.create({
        data: {
          orderId,
          userId: data.userId,
          shippingAddressId: data.shippingAddressId,
          promoCodeId: data.promoCodeId,
          totalAmount: data.totalAmount,
          paymentType: data.paymentType,
          paymentNumber:
            data.paymentType === "bkash" ? data.paymentNumber : null,
          transactionId:
            data.paymentType === "bkash" ? data.transactionId : null,
          totalDiscount: data.totalDiscount,
          couponDiscount: data.couponDiscount,
          paymentStatus: data.paymentStatus || "PENDING",
          deliveryFee: data.deliveryFee,
          deliveryStatus: data.deliveryStatus || "PROCESSING",
          orderStatus: data.orderStatus || "CONFIRMED",
        },
      });

      await tx.orderItem.createMany({
        data: data.orderItems.map((item: OrderItemSchemaType) => ({
          orderId: order.id,
          productId: item.productId,
          sampleId: item.sampleId,
          quantity: item.quantity,
          priceAtPurchase: item.priceAtPurchase,
          itemType: item.itemType,
        })),
      });

      await tx.cart.deleteMany({
        where: {
          userId: data.userId,
        },
      });

      await tx.sampleCart.deleteMany({
        where: {
          userId: data.userId,
        },
      });

      for (const item of data.orderItems) {
        if (item.productId) {
          await tx.product.update({
            where: { id: item.productId },
            data: {
              quantityInStock: {
                decrement: item.quantity,
              },
            },
          });
        }
      }

      return {
        ...order,
        orderItems: data.orderItems,
      };
    });

    return result;
  }

  static async allOrders(filters: OrderFilterType = { page: 1, perPage: 10 }) {
    const defaultStartDate = new Date();
    defaultStartDate.setDate(defaultStartDate.getDate() - 30);
    const defaultEndDate = new Date();

    const where: any = {};

    if (filters?.text) {
      const searchQuery = filters.text.includes("-");
      if (searchQuery) {
        where.orderId = {
          contains: filters.text,
          mode: "insensitive",
        };
      } else {
        where.user = {
          contact: {
            contains: filters.text,
            mode: "insensitive",
          },
        };
      }
    }

    if (filters?.date) {
      const startOfDay = new Date(filters.date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(filters.date);
      endOfDay.setHours(23, 59, 59, 999);
      where.orderDate = {
        gte: startOfDay.toISOString(),
        lte: endOfDay.toISOString(),
      };
    } else {
      where.orderDate = {
        gte: defaultStartDate.toISOString(),
        lte: defaultEndDate.toISOString(),
      };
    }

    const page = filters?.page || 1;
    const perPage = filters?.perPage || 10;
    const skip = (page - 1) * perPage;

    const orders = await prisma.order.findMany({
      where,
      include: {
        orderItem: {
          select: {
            id: true,
            priceAtPurchase: true,
            product: {
              select: {
                title: true,
                price: true,
                discountPrice: true,
                pis: true,
                packet: true,
                images: {
                  select: { imageUrl: true },
                  take: 1,
                  orderBy: { id: "asc" },
                },
              },
            },
            sample: {
              select: {
                title: true,
                price: true,
                images: { select: { imageUrl: true }, take: 1 },
              },
            },
          },
        },
        shippingAddress: true,
        user: {
          select: {
            name: true,
            contact: true,
          },
        },
      },
      orderBy: {
        orderDate: "desc",
      },
      skip,
      take: perPage,
    });

    const total = await prisma.order.count({ where });

    return { orders, total };
  }

  static async updateOrder(id: number, data: OrderUpdateType) {
    const result = await prisma.order.update({
      where: { id },
      data,
    });
    return result;
  }

  static async deleteOrder(id: number) {
    const result = await prisma.$transaction(async (tx) => {
      await tx.orderItem.deleteMany({
        where: { orderId: id },
      });

      const order = await tx.order.delete({
        where: { id },
      });

      return order;
    });

    return result;
  }
}
