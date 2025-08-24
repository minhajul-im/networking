import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Email is required"),
  password: z.string().min(3, "Password is required"),
});

export type SignInSchemaType = z.infer<typeof signInSchema>;
