import { z } from "zod";

export const StoreSampleSchema = z.object({
  pis: z
    .string()
    .min(1)
    .transform((val) => parseInt(val))
    .refine((val) => val > 0, "Pis is a positive number"),
  categoryId: z
    .string()
    .min(1)
    .transform((val) => parseInt(val))
    .refine((val) => val > 0, "Category ID must be a positive number"),
  brandId: z
    .string()
    .min(1, "Brand ID is required")
    .transform((val) => parseInt(val))
    .refine((val) => val > 0, "Brand ID must be a positive number"),
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().min(1, "Description is required"),
  limitTitle: z
    .string()
    .min(1, "Limit title is required")
    .max(255, "Title is too long"),
  limitDescription: z.string().min(1, "Limit description is required"),
  price: z
    .string()
    .min(1, "Price is required")
    .transform((val) => parseFloat(val))
    .refine((val) => val >= 0, "Price must be non-negative"),
  metaTitle: z
    .string()
    .min(1, "Meta title is required")
    .max(255, "Meta title is too long"),
  metaDescription: z.string().min(1, "Meta description is required"),
  isDelivery: z
    .string()
    .transform((val) => val === "true")
    .default("false"),
});
export type StoreSampleType = z.infer<typeof StoreSampleSchema>;

export const UpdateSampleSchema = StoreSampleSchema.partial();
export type UpdateSampleType = z.infer<typeof UpdateSampleSchema>;
