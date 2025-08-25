import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().email("Email is required"),
  password: z.string().min(3, "Password is required"),
});

export type SignInSchemaType = z.infer<typeof signInSchema>;

export const AdminUpdateSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.string().email().optional(),
  currentPassword: z.string().min(6).optional(),
  newPassword: z.string().min(6).optional(),
});

export type AdminUpdateSchemaType = z.infer<typeof AdminUpdateSchema>;
