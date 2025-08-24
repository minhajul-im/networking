import { z } from "zod";

export const promoCodeSchema = z.object({
  code: z.string().min(2).max(20),
  title: z.string().min(2).max(100),
  discountType: z.number().int(),
  discountValue: z.number().positive(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  minOrderAmount: z.number().positive().nullable().optional(),
  maxUses: z.number().int().positive().nullable().optional(),
  currentUses: z.number().int().nonnegative().default(0),
  isActive: z.boolean().default(true),
});

export type PromoCodeSchemaType = z.infer<typeof promoCodeSchema>;

export const updatePromoCodeSchema = promoCodeSchema.partial();
export type PromoCodeUpdateSchemaType = z.infer<typeof updatePromoCodeSchema>;

export const useCodeSchema = z.object({
  code: z.string().min(2).max(20),
  totalAmount: z.number().min(2).positive(),
});
export type UseCodeSchemaType = z.infer<typeof useCodeSchema>;
