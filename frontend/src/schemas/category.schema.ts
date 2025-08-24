import { z } from "zod";

export const createCategorySchema = z.object({
  categoryName: z.string().min(1, "Category is required"),
});

export type CreateCategoryType = z.infer<typeof createCategorySchema>;
