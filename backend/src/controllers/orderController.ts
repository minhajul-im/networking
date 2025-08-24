import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { getIdFromParams } from "../helper";
import { OrderServices } from "../services/OrderServices";
import {
  OrderFilterSchema,
  OrderItemSchemaType,
  OrderSchema,
  OrderUpdateSchema,
} from "../schemas/order.schema";
import { UserServices } from "../services/UserServices";
import { prisma } from "../lib/prisma";
import { PromoCodeServices } from "../services/PromoCodeServices";

export const getOrders = async (req: Request, res: Response) => {
  try {
    const data = OrderFilterSchema.parse(req.query);

    const { orders, total } = await OrderServices.allOrders({
      text: data.text,
      date: data.date,
      page: data.page,
      perPage: data.perPage,
    });

    const totalPages = Math.ceil(total / data.perPage);

    return SuccessHandler.handle(res, 200, "Success", {
      orders: orders || [],
      pagination: {
        page: data.page || 1,
        perPage: data.perPage || 1,
        total: total || 0,
        totalPages: totalPages || 0,
      },
    });
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
export const storeOrder = async (req: Request, res: Response) => {
  try {
    const data = OrderSchema.parse(req.body);

    const userId = await UserServices.getUserByToken(req);
    if (!userId) {
      return MessageError.handle(res, 401, "Unauthorized");
    }

    if (data.shippingAddressId) {
      const address = await prisma.address.findFirst({
        where: { id: data.shippingAddressId, userId },
      });
      if (!address) {
        return MessageError.handle(
          res,
          401,
          "Invalid or unauthorized shipping address"
        );
      }
    }

    if (data?.paymentType === "bkash") {
      if (!data?.paymentNumber && !data?.transactionId) {
        return MessageError.handle(res, 400, "Payment details are required");
      }
    }

    if (data.promoCodeId) {
      const promo = await prisma.promoCode.findUnique({
        where: { id: data.promoCodeId },
      });
      if (!promo) {
        return MessageError.handle(res, 400, "Invalid promo code");
      }

      const subtotal = data.orderItems.reduce(
        (sum: number, item: OrderItemSchemaType) =>
          sum + item.priceAtPurchase * item.quantity,
        0
      );

      const promoData = await PromoCodeServices.validateCode(
        promo.code,
        subtotal
      );

      if (
        Math.abs(promoData.totalDiscount - (data.couponDiscount || 0)) > 0.01
      ) {
        return MessageError.handle(
          res,
          400,
          "Invalid total discount for the promo code"
        );
      }

      const calculatedTotal =
        subtotal + (data.deliveryFee || 0) - promoData.totalDiscount;
      if (Math.abs(calculatedTotal - data.totalAmount) > 0.01) {
        return MessageError.handle(
          res,
          400,
          "Total amount does not match calculated total"
        );
      }
      await PromoCodeServices.useUpdate(promo.code);
    } else {
      if (data.totalDiscount && data.totalDiscount > 0) {
        return MessageError.handle(
          res,
          400,
          "Total discount provided without a promo code"
        );
      }

      const calculatedTotal =
        data.orderItems.reduce(
          (sum: number, item: OrderItemSchemaType) =>
            sum + item.priceAtPurchase * item.quantity,
          0
        ) + (data.deliveryFee || 0);

      if (Math.abs(calculatedTotal - data.totalAmount) > 0.01) {
        return MessageError.handle(
          res,
          400,
          "Total amount does not match calculated total"
        );
      }
    }

    for (const item of data.orderItems) {
      if (item.productId) {
        const product = await prisma.product.findUnique({
          where: { id: item.productId },
        });
        if (!product) {
          return MessageError.handle(
            res,
            400,
            `Product with ID ${item.productId} not found`
          );
        }
      } else if (item.sampleId) {
        const sample = await prisma.sample.findUnique({
          where: { id: item.sampleId },
        });
        if (!sample) {
          return MessageError.handle(
            res,
            400,
            `Sample with ID ${item.sampleId} not found`
          );
        }
      }
    }

    const result = await OrderServices.create({
      ...data,
      userId,
    });

    return SuccessHandler.handle(
      res,
      201,
      "Order confirmed successfully!",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateOrder = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const data = OrderUpdateSchema.parse(req.body);

    const result = await OrderServices.updateOrder(id, data);

    return SuccessHandler.handle(res, 200, "Order Update Successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteOrder = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await OrderServices.deleteOrder(id);

    return SuccessHandler.handle(res, 200, "Delete Order Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
