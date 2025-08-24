import { z } from "zod";

export const PostSchema = z.object({
  author: z.string().min(1, "Author is required"),
  title: z.string().min(1, "Meta title is required"),
  description: z.string().min(1, "Meta description is required"),
});

export type PostSchemaType = z.infer<typeof PostSchema>;
