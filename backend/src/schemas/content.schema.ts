import { z } from "zod";
import { CONTENT_TYPES } from "../constant";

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

export const UpdateContentSchema = z
  .object({
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    content: z.string().optional(),
    type: z.enum(CONTENT_TYPES).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
    path: [],
  });

export type UpdateContentSchemaType = z.infer<typeof UpdateContentSchema>;
