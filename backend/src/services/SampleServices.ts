import { prisma } from "../lib/prisma";
import { UpdateDeliveryStatusType } from "../schemas/product.schema";
import { UpdateSampleType } from "../schemas/sample.schema";
import { SampleItemType, SampleType } from "../types/sample.type";

const option = {
  images: { select: { imageUrl: true } },
  brand: { select: { brandName: true } },
  category: { select: { categoryName: true } },
};

export class SampleServices {
  static async getSampleForHome() {
    const samples = await prisma.sample.findMany({
      include: { ...option },
    });

    return this.format(samples);
  }

  static format(samples: SampleItemType[]) {
    const result = samples?.map((item: SampleItemType) => ({
      ...item,
      brand: item.brand.brandName,
      category: item.category.categoryName,
      images: item.images?.map((img) => img.imageUrl) || [],
    }));

    return result;
  }

  static async samples() {
    return await prisma.sample.findMany({
      include: {
        images: { select: { imageUrl: true, id: true } },
        brand: { select: { brandName: true } },
        category: { select: { categoryName: true } },
      },
    });
  }

  static async create(data: SampleType) {
    return await prisma.sample.create({ data });
  }

  static async update(id: number, data: UpdateSampleType) {
    return await prisma.sample.update({
      where: { id },
      data,
      include: { ...option },
    });
  }

  static async findById(id: number) {
    return await prisma.sample.findUnique({
      where: { id },
      include: { ...option },
    });
  }

  static async updateStatus(id: number, data: UpdateDeliveryStatusType) {
    return await prisma.sample.update({
      where: { id },
      data,
      include: { ...option },
    });
  }

  static async remove(id: number) {
    await prisma.sample.delete({ where: { id } });
  }
}
