import { formatDate } from "../helper";
import { prisma } from "../lib/prisma";
import { useCodeSchema } from "../schemas/promo.code.schema";
import { PromoCodeType, PromoCodeUpdateType } from "../types/promo.code.type";

export class PromoCodeServices {
  static async validateCode(code: string, totalAmount: number) {
    const { code: validatedCode, totalAmount: validatedTotal } =
      useCodeSchema.parse({ code, totalAmount });

    const promoCode = await prisma.promoCode.findUnique({
      where: { code: validatedCode },
    });

    if (!promoCode) {
      throw new Error("Invalid promo code");
    }

    if (!promoCode.isActive) {
      throw new Error("This code is inactive");
    }

    const currentDate = new Date();
    if (currentDate < new Date(promoCode.startDate)) {
      throw new Error(`Valid from ${formatDate(promoCode.startDate)}`);
    }

    if (currentDate > new Date(promoCode.endDate)) {
      throw new Error(`Expired on ${formatDate(promoCode.endDate)}`);
    }

    if (promoCode.maxUses && promoCode.currentUses >= promoCode.maxUses) {
      throw new Error("This code is no longer available");
    }

    if (promoCode.minOrderAmount && validatedTotal < promoCode.minOrderAmount) {
      const remainingAmount = promoCode.minOrderAmount - validatedTotal;
      throw new Error(
        `Minimum order of ৳${remainingAmount.toFixed(
          2
        )} required for this promo`
      );
    }

    const calculatedDiscount =
      promoCode.discountType === 1
        ? promoCode.discountValue
        : (validatedTotal * promoCode.discountValue) / 100;

    return {
      id: promoCode.id,
      code: promoCode.code,
      title: promoCode.title,
      discountType: promoCode.discountType,
      totalDiscount: calculatedDiscount,
      totalAmount: validatedTotal,
      afterDiscountAmount: validatedTotal - calculatedDiscount,
      validUntil: formatDate(promoCode.endDate),
    };
  }
  static async create(
    data: Omit<PromoCodeType, "configId"> & { configId: number }
  ) {
    return await prisma.promoCode.create({ data });
  }

  static async useCode(code: string) {
    return await prisma.promoCode.findUnique({ where: { code } });
  }

  static async useUpdate(code: string) {
    return await prisma.promoCode.update({
      where: { code },
      data: { currentUses: { increment: 1 } },
    });
  }

  static async existing(code: string) {
    return await prisma.promoCode.findUnique({ where: { code } });
  }

  static async update(id: number, data: PromoCodeUpdateType) {
    return await prisma.promoCode.update({
      where: { id },
      data,
    });
  }

  static async getAll() {
    return await prisma.promoCode.findMany();
  }

  static async remove(id: number) {
    await prisma.promoCode.delete({ where: { id } });
  }
}
