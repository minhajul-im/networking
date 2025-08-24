import { z } from "zod";

export const OrderFilterSchema = z.object({
  text: z.string().optional(),
  date: z
    .string()
    .refine((val) => !val || !isNaN(Date.parse(val)), {
      message: "Invalid date, must be a valid ISO date string",
    })
    .optional(),
  page: z.number().int().min(1).optional().default(1),
  perPage: z.number().int().min(1).max(100).optional().default(10),
});

export type OrderFilterType = z.infer<typeof OrderFilterSchema>;

export const OrderUpdateSchema = z.object({
  paymentStatus: z.string().nullable().optional(),
  deliveryStatus: z.string().nullable().optional(),
  orderStatus: z.string().nullable().optional(),
});

export type OrderUpdateType = z.infer<typeof OrderUpdateSchema>;
