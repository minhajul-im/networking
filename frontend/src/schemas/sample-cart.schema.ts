import { z } from "zod";

export const StoreSampleCartSchema = z.object({
  sampleId: z.number().min(1, "Product ID is required"),
  price: z.number().min(0, "Price cannot be negative"),
  quantity: z.number().min(1, "Quantity is required and number"),
});
export type StoreSampleCartType = z.infer<typeof StoreSampleCartSchema>;
