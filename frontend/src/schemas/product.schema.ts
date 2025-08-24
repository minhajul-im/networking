import { z } from "zod";

export const StoreProductSchema = z.object({
  packet: z.number().min(1, "Packet must be a positive number"),
  pis: z.number().min(1, "Pis must be a positive number"),
  categoryId: z.number().min(1, "Category ID must be a positive number"),
  brandId: z.number().min(1, "Brand ID must be a positive number"),
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().min(1, "Description is required"),
  price: z.number().min(0, "Price must be non-negative"),
  isDelivery: z.boolean(),
  discountPrice: z.number().optional(),
  quantityInStock: z
    .number()
    .int()
    .min(0, "Quantity in stock must be a non-negative integer"),
  metaTitle: z
    .string()
    .min(1, "Meta title is required")
    .max(255, "Meta title is too long"),
  metaDescription: z.string().min(1, "Meta description is required"),
});
export type StoreProductType = z.infer<typeof StoreProductSchema>;

export const UpdateProductSchema = StoreProductSchema.partial();
export type UpdateProductTypee = z.infer<typeof UpdateProductSchema>;

export const UpdateDeliveryStatus = z.object({
  isDelivery: z.boolean(),
});
export type UpdateDeliveryStatusType = z.infer<typeof UpdateDeliveryStatus>;

////////////////// old

export const store = z.object({
  categoryId: z.number().int(),
  brandId: z.number().int(),
  title: z.string().min(1, "Title is required"),
  SKU: z.string().optional(),
  price: z.number().min(0, "Price must be positive"),
  discountPrice: z.number().optional().nullable(),
  quantityInStock: z.number().int().min(0, "Quantity must be positive"),
  metaTitle: z.string().min(1, "Meta title is required"),
  isDelivery: z.boolean().optional(),
  metaDescription: z.string().min(1, "Meta description is required"),
});

export type CreateProductType = z.infer<typeof store>;

export const updateProductSchema = store.partial();
export type UpdateProductType = z.infer<typeof updateProductSchema>;
