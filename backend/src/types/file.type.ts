export interface VideoType {
  id?: number;
  videoUrl: string;
  productId?: number;
  categoryId?: number;
  brandId?: number;
}

export interface ImageStoreMultiType {
  imageUrl: string;
  siteLogoConfigId?: number;
  favIconConfigId?: number;
  configId?: number;
  brandId?: number;
  postId?: number;
  sampleId?: number;
  productId?: number;
}

export interface ImageType {
  id: number;
  productId?: number | null;
  configId?: number | null;
  siteLogoConfigId?: number | null;
  favIconConfigId?: number | null;
  imageUrl: string;
}

export interface FileType {
  images?: Express.Multer.File[];
  video?: Express.Multer.File[];
}

export interface DetailsType {
  productId?: number;
  configId?: number;
  brandId?: number;
  categoryId?: number;
  siteLogoConfigId?: number;
  favIconConfigId?: number;
  imageType?: "SITE-LOGO" | "FAV-ICON";
}
