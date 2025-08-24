import { prisma } from "../lib/prisma";
import { SampleCartAddType } from "../types/sample-cart.type";

const productInclude = {
  include: {
    images: { select: { imageUrl: true } },
    video: { select: { videoUrl: true } },
    brand: { select: { brandName: true } },
    category: { select: { categoryName: true } },
  },
};
const options = {
  include: {
    images: { select: { imageUrl: true } },
    brand: { select: { brandName: true } },
    category: { select: { categoryName: true } },
  },
};

export class SampleCartServices {
  static async add(data: SampleCartAddType) {
    return await prisma.sampleCart.create({
      data,
      include: { sample: options },
    });
  }

  static async removeAll() {
    return await prisma.sampleCart.deleteMany();
  }
  static async findSampleId(sampleId: number, userId: number) {
    return await prisma.sampleCart.findMany({
      where: { sampleId, userId },
      include: { sample: options },
    });
  }

  static async getUserId(userId: number) {
    return await prisma.sampleCart.findMany({
      where: { userId },
      include: { sample: options },
    });
  }

  static async remove(id: number, userId: number) {
    await prisma.sampleCart.delete({ where: { id, userId } });
  }
}
