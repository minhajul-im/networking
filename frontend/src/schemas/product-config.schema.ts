import { z } from "zod";

export const ProductConfigSchema = z.object({
  title: z.string().min(1, { message: "Title must be a non-empty string" }),
  limit: z
    .number()
    .int()
    .positive({ message: "Limit must be a positive integer" }),
  pis: z.number().int().positive({ message: "Pis must be a positive integer" }),
});

export type ProductConfigSchemaType = z.infer<typeof ProductConfigSchema>;
