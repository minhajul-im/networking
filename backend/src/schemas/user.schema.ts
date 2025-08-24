import { z } from "zod";

export const userSignUpSchema = z.object({
  name: z.string().min(3, "Name required"),
  contact: z
    .string()
    .min(1, "Contact required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      {
        message: "Invalid email or phone",
      }
    ),
  password: z.string().min(6, "Password must be 6+ characters"),
});

export type UserSignUpType = z.infer<typeof userSignUpSchema>;

export const userSignInSchema = z.object({
  contact: z
    .string()
    .min(1, "Contact required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      {
        message: "Invalid email or phone",
      }
    ),
  password: z.string().min(6, "Password must be 6+ characters"),
});

export type UserSignInType = z.infer<typeof userSignInSchema>;

export const userSchemaUpdate = userSignUpSchema.partial();
export type UserUpdateType = z.infer<typeof userSchemaUpdate>;

export const UserFilterSchema = z.object({
  contact: z.string().optional(),
  page: z.coerce.number().int().min(1).optional().default(1),
  perPage: z.coerce.number().int().min(1).max(100).optional().default(10),
});

export type UserFilterType = z.infer<typeof UserFilterSchema>;

export const userForgotSchema = z.object({
  contact: z
    .string()
    .min(1, "Contact required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      {
        message: "Invalid email or phone",
      }
    ),
});
export type UserForgotType = z.infer<typeof userForgotSchema>;

export const userResetPasswordSchema = z.object({
  contact: z
    .string()
    .min(1, "Contact required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+8801[3-9]\d{8}|01[3-9]\d{8})$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      {
        message: "Invalid email or phone",
      }
    ),
  newPassword: z.string().min(6, "Password must be 6+ characters"),
});

export type UserResetPasswordType = z.infer<typeof userResetPasswordSchema>;
