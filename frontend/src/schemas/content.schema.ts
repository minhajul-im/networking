import { CONTENT_TYPES } from "@/constant";
import { z } from "zod";

export const StoreContentSchema = z
  .object({
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    content: z.string().optional(),
    type: z.enum(CONTENT_TYPES),
  })
  .refine(
    (data) =>
      data.metaTitle ||
      data.metaDescription ||
      data.content || {
        message: "At least one content field must be provided",
        path: [],
      }
  );

export type StoreContentSchemaType = z.infer<typeof StoreContentSchema>;
