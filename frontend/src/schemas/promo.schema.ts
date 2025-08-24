import { z } from "zod";

export const promoCodeSchema = z.object({
  code: z.string().min(2).max(20),
  title: z.string().min(2).max(100),
  discountType: z.number().int(),
  discountValue: z.number().positive(),
  minOrderAmount: z.number().positive().nullable().optional(),
  maxUses: z.number().int().positive().nullable().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().optional(),
});

export type PromoCodeSchemaType = z.infer<typeof promoCodeSchema>;

export const PromoCodeStatus = z.object({
  isActive: z.boolean().optional(),
});

export type PromoCodeStatusType = z.infer<typeof PromoCodeStatus>;

export const UseCodeSchema = z.object({
  code: z.string().min(2).max(20),
  totalAmount: z.number().min(2).positive(),
});
export type UseCodeSchemaType = z.infer<typeof UseCodeSchema>;
