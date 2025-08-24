import { z } from "zod";

export const createBrandSchema = z.object({
  brandName: z.string().min(1, "Brand is required"),
});

export type CreateBrandType = z.infer<typeof createBrandSchema>;
