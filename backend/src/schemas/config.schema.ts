import { z } from "zod";

export const configSchema = z.object({
  // Site Information
  siteName: z.string().optional().nullable(),
  siteUrl: z.string().optional().nullable(),
  adminDashboardName: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  email: z.string().email().optional().nullable(),
  bkashNumber: z.string().optional().nullable(),

  // Product Delivery
  productFeeDhaka: z.number().min(0).optional().nullable(),
  productFeeOutsideDhaka: z.number().min(0).optional().nullable(),
  productDeliveryDays: z.string().optional().nullable(),

  // Sample Delivery
  sampleFeeDhaka: z.number().min(0).optional().nullable(),
  sampleFeeOutsideDhaka: z.number().min(0).optional().nullable(),
  sampleDeliveryDays: z.string().optional().nullable(),
  isActiveSample: z.boolean().optional().nullable(),

  // Content
  footerDescription: z.string().optional().nullable(),
  marqueeText: z.string().optional().nullable(),
  copyRightText: z.string().optional().nullable(),

  // Social Media
  facebook: z.string().optional().nullable(),
  twitter: z.string().optional().nullable(),
  instagram: z.string().optional().nullable(),
  youtube: z.string().optional().nullable(),
  linkedin: z.string().optional().nullable(),

  // Pixel
  facebookAdsId: z.string().optional().nullable(),
  googleAdsId: z.string().optional().nullable(),
  googleAnalyticsId: z.string().optional().nullable(),

  isActive: z.boolean().default(true),
});

export type ConfigSchemaType = z.infer<typeof configSchema>;
