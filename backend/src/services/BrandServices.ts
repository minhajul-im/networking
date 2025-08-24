import { prisma } from "../lib/prisma";
import { BrandType, BrandTypeResult } from "../types/brand.type";

export class BrandServices {
  static async create(brand: BrandType) {
    const newBrand = await prisma.brand.create({ data: brand });
    return newBrand;
  }

  static async findBrandById(id: number) {
    const brand = await prisma.brand.findUnique({
      where: { id },
      include: {
        videos: { select: { videoUrl: true } },
        brandThumbnail: { select: { imageUrl: true } },
      },
    });
    return brand;
  }

  static async removeVideo(id: number) {
    const result = await prisma.brand.update({
      where: { id },
      data: { videos: { disconnect: true } },
      include: { videos: true },
    });
    return result;
  }
  static async removeImage(id: number) {
    const result = await prisma.brand.update({
      where: { id },
      data: { brandThumbnail: { disconnect: true } },
      include: { brandThumbnail: true },
    });
    return result;
  }

  static format(brands: BrandTypeResult[]) {
    return (
      brands?.map((item) => {
        const { videos, ...rest } = item;

        return {
          ...rest,
          brandThumbnail: item.brandThumbnail?.imageUrl || null,
          videoUrl: videos?.videoUrl || null,
        };
      }) || []
    );
  }

  static async updateBrand(id: number, data: BrandType) {
    const brand = await prisma.brand.update({
      where: { id },
      data,
      include: {
        videos: { select: { videoUrl: true } },
        brandThumbnail: { select: { imageUrl: true } },
      },
    });
    return brand;
  }

  static async allBrands() {
    const brands = await prisma.brand.findMany({
      include: {
        videos: { select: { videoUrl: true } },
        brandThumbnail: { select: { imageUrl: true } },
      },
    });

    return this.format(brands);
  }

  static async deleteBrand(id: number) {
    await prisma.brand.delete({ where: { id } });
  }
}
