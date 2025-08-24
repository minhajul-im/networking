import { z } from "zod";

export const postSchema = z.object({
  content: z.string().min(1, "Content is required"),
  author: z.string().min(1, "Author is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

export type PostSchemaType = z.infer<typeof postSchema>;

export const postSchemaUpdate = postSchema.partial();

export type PostSchemaUpdateType = z.infer<typeof postSchemaUpdate>;
