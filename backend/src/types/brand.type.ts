export interface BrandType {
  brandName: string;
}
export interface BrandTypeResult {
  id: number;
  brandName: string;
  videos?: { videoUrl?: string | null } | null;
  brandThumbnail?: { imageUrl?: string | null } | null;
  createdAt: Date;
  updatedAt: Date;
}
