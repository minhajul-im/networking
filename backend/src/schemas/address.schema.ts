import { z } from "zod";

export const addressSchema = z.object({
  userId: z.number().int().optional(),
  fullName: z.string().min(3),
  contact: z
    .string()
    .min(1, "Email or phone number is required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+880\d{10}|0\d{10})$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      {
        message: "Please provide a valid email or phone number",
      }
    ),
  city: z.number().int(),
  address: z.string().min(3),
});
export type AddressCreateType = z.infer<typeof addressSchema>;

export const addressSchemaUpdate = addressSchema.partial();
export type AddressUpdateType = z.infer<typeof addressSchemaUpdate>;
