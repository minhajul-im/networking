import { z } from "zod";

export const StoreSampleSchema = z.object({
  pis: z.number().min(1, "Pis must be a positive number"),
  categoryId: z.number().min(1, "Category ID must be a positive number"),
  brandId: z.number().min(1, "Brand ID must be a positive number"),
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().min(1, "Description is required"),
  limitTitle: z
    .string()
    .min(1, "Limit title is required")
    .max(255, "Title is too long"),
  limitDescription: z.string().min(1, "Limit description is required"),
  isDelivery: z.boolean(),
  price: z.number().int().min(0, "Price is required"),
  metaTitle: z
    .string()
    .min(1, "Meta title is required")
    .max(255, "Meta title is too long"),
  metaDescription: z.string().min(1, "Meta description is required"),
});
export type StoreSampleType = z.infer<typeof StoreSampleSchema>;

export const UpdateSampleSchema = StoreSampleSchema.partial();
