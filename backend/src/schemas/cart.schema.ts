import { z } from "zod";

export const cartSchema = z.object({
  productId: z.number().min(1),
  quantity: z.number().min(1),
});
export const updateCartSchema = z.object({
  quantity: z.number().min(1),
});
