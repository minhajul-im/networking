import { z } from "zod";

export const StoreProductSchema = z.object({
  pis: z
    .string()
    .min(1)
    .transform((val) => parseInt(val))
    .refine((val) => val > 0, "Pis is a positive number"),
  packet: z
    .string()
    .min(1)
    .transform((val) => parseInt(val))
    .refine((val) => val > 0, "Packet is a positive number"),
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
  price: z
    .string()
    .min(1, "Price is required")
    .transform((val) => parseFloat(val))
    .refine((val) => val >= 0, "Price must be non-negative"),
  discountPrice: z
    .string()
    .transform((val) => (val ? parseFloat(val) : null))
    .optional()
    .nullable()
    .refine(
      (val) => val === null || val,
      "Discount price must be non-negative"
    ),
  quantityInStock: z
    .string()
    .min(1, "Quantity in stock is required")
    .transform((val) => parseInt(val))
    .refine((val) => val >= 0, "Quantity in stock must be non-negative"),
  metaTitle: z
    .string()
    .min(1, "Meta title is required")
    .max(255, "Meta title is too long"),
  isDelivery: z
    .string()
    .transform((val) => val === "true")
    .default("false"),
  metaDescription: z.string().min(1, "Meta description is required"),
});
export type StoreProductType = z.infer<typeof StoreProductSchema>;

export const UpdateProductSchema = StoreProductSchema.partial();
export type UpdateProductType = z.infer<typeof UpdateProductSchema>;

export const UpdateDeliveryStatus = z.object({
  isDelivery: z.boolean(),
});
export type UpdateDeliveryStatusType = z.infer<typeof UpdateDeliveryStatus>;
