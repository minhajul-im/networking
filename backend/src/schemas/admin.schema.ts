import { z } from "zod";

export const adminSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export const adminSigninSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const adminUpdateSchema = z.object({
  name: z.string().min(3).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
});
