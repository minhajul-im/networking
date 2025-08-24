import { z } from "zod";

export const distributorSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().min(1, "Address is required"),
  thana: z.string().min(1, "Thana is required"),
  district: z.string().min(1, "District is required"),
  type: z.number().min(1, "Type is required"),
  status: z.number().min(1, "Status is required"),
});

export type DistributorSchemaType = z.infer<typeof distributorSchema>;
