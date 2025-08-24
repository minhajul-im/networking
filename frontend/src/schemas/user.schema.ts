import { z } from "zod";

export const UserSignUpSchema = z.object({
  name: z.string().min(3, "Name is required"),
  contact: z
    .string()
    .min(1, "Email or phone number is required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) return true;

        const phoneRegex = /^(\+88)?01[3-9]\d{8}$/;
        return phoneRegex.test(value);
      },
      {
        message:
          "Must be a valid email or Bangladeshi phone (e.g., +88013... or 013...)",
      }
    ),
  password: z.string().min(3, "Password is required"),
});

export type UserSignUpSchemaType = z.infer<typeof UserSignUpSchema>;

export const UserSignInSchema = z.object({
  contact: z
    .string()
    .min(1, "Email or phone number is required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) return true;

        const phoneRegex = /^(\+88)?01[3-9]\d{8}$/;
        return phoneRegex.test(value);
      },
      {
        message:
          "Must be a valid email or Bangladeshi phone (e.g., +88013... or 013...)",
      }
    ),
  password: z.string().min(3, "Password is required"),
});

export type UserSignInSchemaType = z.infer<typeof UserSignInSchema>;

export const UserFilterSchema = z.object({
  contact: z.string().optional(),
  page: z.number().int().min(1).optional().default(1),
  perPage: z.number().int().min(1).max(100).optional().default(10),
});

export type UserFilterType = z.infer<typeof UserFilterSchema>;

export const UserForgotSchema = z.object({
  contact: z
    .string()
    .min(1, "Email or phone number is required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) return true;

        const phoneRegex = /^(\+88)?01[3-9]\d{8}$/;
        return phoneRegex.test(value);
      },
      {
        message:
          "Must be a valid email or Bangladeshi phone (e.g., +88013... or 013...)",
      }
    ),
});

export type UserForgotSchemaType = z.infer<typeof UserForgotSchema>;

export const UserResetPasswordSchema = z.object({
  newPassword: z.string().min(3, "Password is required"),
});

export type UserResetPasswordSchemaType = z.infer<
  typeof UserResetPasswordSchema
>;

export interface UserResetPasswordType extends UserResetPasswordSchemaType {
  contact: string;
}
