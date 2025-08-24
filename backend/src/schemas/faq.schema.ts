import { z } from "zod";

export const faqSchema = z.object({
  question: z.string().min(1, "Question is required"),
  answer: z.string().min(1, "Answer is required"),
});

export type FaqCreateType = z.infer<typeof faqSchema>;

export const faqSchemaUpdate = faqSchema.partial();

export type FaqUpdateType = z.infer<typeof faqSchemaUpdate>;
