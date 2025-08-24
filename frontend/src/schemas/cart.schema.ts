import { z } from "zod";

export const StoreCartSchema = z.object({
  productId: z.number().min(1, "Product ID is required"),
  quantity: z.number().min(1, "Quantity is required and number"),
});
export type StoreCartType = z.infer<typeof StoreCartSchema>;

export const UpdateCartSchema = StoreCartSchema.partial();
export type UpdateCartType = z.infer<typeof UpdateCartSchema>;
