import { z } from "zod";

export const siteUtilitySchema = z.object({
  // Site Info
  siteName: z.string().optional(),
  siteUrl: z.string().optional(),
  adminDashboardName: z.string().optional(),
  location: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional(),

  // Payment
  bkashNumber: z.string().optional(),

  // Product Delivery
  productFeeDhaka: z.number().min(0, "Must be positive").optional().nullable(),
  productFeeOutsideDhaka: z
    .number()
    .min(0, "Must be positive")
    .optional()
    .nullable(),
  productDeliveryDays: z.string().optional(),

  // Sample Delivery
  sampleFeeDhaka: z.number().min(0, "Must be positive").optional().nullable(),
  sampleFeeOutsideDhaka: z
    .number()
    .min(0, "Must be positive")
    .optional()
    .nullable(),
  sampleDeliveryDays: z.string().optional(),
  isActiveSample: z.boolean().optional(),

  // Footer
  footerDescription: z.string().optional(),
  marqueeText: z.string().optional(),
  copyRightText: z.string().optional(),

  // Social
  facebook: z.string().optional(),
  twitter: z.string().optional(),
  instagram: z.string().optional(),
  youtube: z.string().optional(),
  linkedin: z.string().optional(),

  // Pixel
  facebookAdsId: z.string().optional().nullable(),
  googleAdsId: z.string().optional().nullable(),
  googleAnalyticsId: z.string().optional().nullable(),
});

export type SiteUtilitySchemaType = z.infer<typeof siteUtilitySchema>;
