export interface ImageRelationInput {
  connect?: { id: number }[];
  create?: { imageUrl: string }[];
}

export interface ConfigType {
  siteName?: string;
  adminDashboardName?: string;
  location?: string;
  phone?: string;
  email?: string;
  isActive?: boolean;
  siteLogo?: { connect?: { id: number } } | { create?: { imageUrl: string } };
  favIcon?: { connect?: { id: number } } | { create?: { imageUrl: string } };
  promotionalBanner?: {
    connect?: { id: number }[];
    create?: { imageUrl: string }[];
  };
}

export interface ConfigTypeResult {
  id: number;
  siteUrl: string | null;
  siteName: string | null;
  location: string | null;
  phone: string | null;
  email: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  // Image
  favIcon: { imageUrl: string } | null;
  siteLogo: { imageUrl: string } | null;
  promotionalBanner: { imageUrl: string }[] | [];

  // Delivery Fields
  productFeeDhaka?: number | null;
  productFeeOutsideDhaka?: number | null;
  productDeliveryDays?: string | null;

  sampleFeeDhaka?: number | null;
  sampleFeeOutsideDhaka?: number | null;
  sampleDeliveryDays?: string | null;

  // sample
  isActiveSample?: boolean | null;

  // Social Fields
  facebook?: string | null;
  twitter?: string | null;
  instagram?: string | null;
  youtube?: string | null;
  linkedin?: string | null;

  // Footer
  bkashNumber?: string | null;
  footerDescription?: string | null;
  marqueeText?: string | null;
  copyRightText?: string | null;

  //Pixel
  facebookAdsId?: string | null;
  googleAdsId?: string | null;
  googleAnalyticsId?: string | null;
}
