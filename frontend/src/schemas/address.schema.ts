import { z } from "zod";

export const createAddressSchema = z.object({
  userId: z
    .number()
    .int()
    .positive("User ID must be a positive integer")
    .optional(),
  fullName: z.string().min(1, "Full name is required"),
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
  address: z.string().min(1, "Address is required"),
});

export type CreateAddressType = z.infer<typeof createAddressSchema>;

// WHEN USER CREATE THE ADDRESS
export const AddressSchema = z.object({
  fullName: z.string().min(1, "errors.full_name_required"),
  contact: z
    .string()
    .min(1, "errors.contact_required")
    .refine(
      (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^(?:\+880\d{10}|0\d{10})$/;
        return emailRegex.test(value) || phoneRegex.test(value);
      },
      {
        message: "errors.invalid_contact",
      }
    ),
  city: z.number().int(),
  address: z.string().min(1, "errors.full_address_required"),
});

export type AddressSchemaType = z.infer<typeof AddressSchema>;
