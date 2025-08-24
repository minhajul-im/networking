import { ApiResponseWithObject } from "./api.response.type";
import { FaqType } from "./faqs.type";

interface BannerType {
  id: number;
  imageUrl: string;
}

export interface SettingsType {
  id: number;
  siteName: string | null;
  siteUrl: string | null;
  adminDashboardName: string | null;

  location: string | null;
  phone: string | null;
  email: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  // Image
  favIcon: string | null;
  siteLogo: string | null;
  promotionalBanner: BannerType[];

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

interface InitialConfig {
  config: SettingsType;
  faqs: FaqType[];
}

export type InitialConfigType = ApiResponseWithObject<InitialConfig>;

export interface SiteImage {
  preview: string;
  file?: File;
}

export interface PromotionalBannerType {
  id?: number;
  preview: string;
  file?: File;
  isExisting?: boolean;
}

export interface SiteStateType {
  logo?: SiteImage | null;
  favicon?: SiteImage | null;
  brandThumbnail?: SiteImage | null;
  postImage?: SiteImage | null;
}

export interface SiteUtilityProps {
  siteUtility: SettingsType;
}
