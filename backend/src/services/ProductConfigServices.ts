import { prisma } from "../lib/prisma";
import { ProductConfigType } from "../schemas/product.config.schema";

export class ProductConfigServices {
  static async createProductConfig(productConfig: ProductConfigType) {
    const newProductConfig = await prisma.productConfig.create({
      data: productConfig,
    });
    return newProductConfig;
  }

  static async findProductConfigById(id: number) {
    const productConfig = await prisma.productConfig.findUnique({
      where: { id },
    });
    return productConfig;
  }

  static async updateProductConfig(id: number, updateData: ProductConfigType) {
    const productConfig = await prisma.productConfig.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        title: true,
        limit: true,
        pis: true,
        updatedAt: true,
        createdAt: false,
      },
    });
    return productConfig;
  }

  static async allProductConfigs() {
    const productConfigs = await prisma.productConfig.findMany();
    return productConfigs;
  }

  static async deleteProductConfig(id: number) {
    await prisma.productConfig.delete({ where: { id } });
  }
}
