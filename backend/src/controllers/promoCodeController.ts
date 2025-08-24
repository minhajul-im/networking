import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { formatDate, getIdFromParams } from "../helper";
import { PromoCodeServices } from "../services/PromoCodeServices";
import {
  promoCodeSchema,
  updatePromoCodeSchema,
  useCodeSchema,
} from "../schemas/promo.code.schema";
import { ConfigServices } from "../services/ConfigServices";
import { prisma } from "../lib/prisma";

export const getPromoCodes = async (req: Request, res: Response) => {
  try {
    const result = (await PromoCodeServices.getAll()) || [];
    SuccessHandler.handle(res, 200, "Success", result);
  } catch (error: unknown) {
    ErrorHandler.handle(error, res);
  }
};

export const storePromoCode = async (req: Request, res: Response) => {
  try {
    const data = promoCodeSchema.parse(req.body);

    const config = await ConfigServices.getConfig();

    if (!config.length) {
      MessageError.handle(res, 400, "Configuration not found");
    }

    const configId: number = config[0].id;

    const existing = await PromoCodeServices.existing(data.code);
    if (existing) {
      MessageError.handle(res, 400, "Promo code already exists");
    }

    const result = await PromoCodeServices.create({
      ...data,
      configId,
      currentUses: data.currentUses ?? 0,
      isActive: data.isActive ?? true,
    });

    SuccessHandler.handle(res, 201, "Promo code created successfully", result);
  } catch (error: unknown) {
    ErrorHandler.handle(error, res);
  }
};

export const usePromoCode = async (req: Request, res: Response) => {
  try {
    const { code, totalAmount } = useCodeSchema.parse(req.body);

    const promoCode = await prisma.promoCode.findUnique({ where: { code } });

    if (!promoCode) {
      return MessageError.handle(res, 404, "Invalid promo code");
    }

    if (!promoCode.isActive) {
      return MessageError.handle(res, 404, "Inactive promo code");
    }

    const currentDate = new Date();
    if (currentDate < new Date(promoCode.startDate)) {
      return MessageError.handle(
        res,
        404,
        `Valid from ${formatDate(promoCode.startDate)}`
      );
    }

    if (currentDate > new Date(promoCode.endDate)) {
      return MessageError.handle(
        res,
        400,
        `Expired on ${formatDate(promoCode.endDate)}`
      );
    }

    if (promoCode.maxUses && promoCode.currentUses >= promoCode.maxUses) {
      return MessageError.handle(res, 400, "This code is no longer available");
    }

    if (promoCode.minOrderAmount && totalAmount < promoCode.minOrderAmount) {
      const remainingAmount = promoCode.minOrderAmount - totalAmount;
      return MessageError.handle(
        res,
        400,
        `Minimum order of ৳${remainingAmount.toFixed(
          2
        )} required for this promo`
      );
    }

    const calculatedDiscount =
      promoCode.discountType === 1
        ? promoCode.discountValue
        : (totalAmount * promoCode.discountValue) / 100;

    const result = {
      id: promoCode.id,
      code: promoCode.code,
      title: promoCode.title,
      discountType: promoCode.discountType,
      totalDiscount: calculatedDiscount,
      totalAmount: totalAmount,
      afterDiscountAmount: totalAmount - calculatedDiscount,
      validUntil: formatDate(promoCode.endDate),
    };

    SuccessHandler.handle(res, 200, "Discount applied!", result);
  } catch (error: unknown) {
    ErrorHandler.handle(error, res);
  }
};

export const updatePromoCode = async (req: Request, res: Response) => {
  try {
    const id: number = getIdFromParams(req);
    const data = updatePromoCodeSchema.parse(req.body);

    const result = await PromoCodeServices.update(id, data);
    SuccessHandler.handle(res, 200, "Promo code updated successfully", result);
  } catch (error: unknown) {
    ErrorHandler.handle(error, res);
  }
};

export const updateStatusPromoCode = async (req: Request, res: Response) => {
  try {
    const id: number = getIdFromParams(req);
    const data = updatePromoCodeSchema.parse(req.body);

    const result = await PromoCodeServices.update(id, data);
    SuccessHandler.handle(res, 200, "Status updated successfully", result);
  } catch (error: unknown) {
    ErrorHandler.handle(error, res);
  }
};

export const deletePromoCode = async (req: Request, res: Response) => {
  try {
    const id: number = getIdFromParams(req);
    await PromoCodeServices.remove(id);
    SuccessHandler.handle(res, 200, "Promo code deleted successfully");
  } catch (error: unknown) {
    ErrorHandler.handle(error, res);
  }
};
