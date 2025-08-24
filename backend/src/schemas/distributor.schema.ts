import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

export const distributorSchema = z.object({
  uniqueId: z
    .string()
    .uuid()
    .default(() => uuidv4()),
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().min(1, "Address is required"),
  type: z.string().min(1, "Type is required"),
  thana: z.string().min(1, "Thana is required"),
  district: z.string().min(1, "District is required"),
  status: z.string().min(1, "Status is required"),
});

export const distributorUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").optional(),
  phone: z.string().min(1, "Phone is required").optional(),
  address: z.string().min(1, "Address is required").optional(),
  type: z.string().min(1, "Type is required").optional(),
  thana: z.string().min(1, "Thana is required").optional(),
  district: z.string().min(1, "District is required").optional(),
  status: z.string().min(1, "Status is required").optional(),
});

export type DistributorCreateType = z.infer<typeof distributorSchema>;
export type DistributorUpdateType = z.infer<typeof distributorUpdateSchema>;
