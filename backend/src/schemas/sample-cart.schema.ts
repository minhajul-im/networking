import { z } from "zod";

export const sampleCartSchema = z.object({
  sampleId: z.number().min(1, "Sample ID is required"),
  price: z.number().min(0, "Price cannot be negative"),
  quantity: z.number().min(1, "Minimum quantity is 1"),
});

export type SampleCartSchemeType = z.infer<typeof sampleCartSchema>;
