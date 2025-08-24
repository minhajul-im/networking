import { prisma } from "../lib/prisma";
import {
  UpdateProductType,
  UpdateDeliveryStatusType,
} from "../schemas/product.schema";
import { ProductItem, ProductStoreType } from "../types/product.type";
import { ProductConfigServices } from "./ProductConfigServices";

const option = {
  images: { select: { imageUrl: true } },
  video: { select: { videoUrl: true } },
  brand: { select: { brandName: true } },
  category: { select: { categoryName: true } },
};

export class ProductServices {
  static async getProductsForHome() {
    const productConfigs = await ProductConfigServices.allProductConfigs();

    const products = await Promise.all(
      productConfigs?.map(async (config) => {
        const filteredProducts = await prisma.product.findMany({
          where: { pis: config.pis },
          orderBy: { packet: "asc" },
          take: config.limit,
          include: { ...option },
        });

        return {
          title: config.title,
          data: this.format(filteredProducts),
        };
      })
    );

    return products;
  }
  static async getProducts(search?: string) {
    const productConfigs = await ProductConfigServices.allProductConfigs();

    const products = await Promise.all(
      productConfigs?.map(async (config) => {
        const filteredProducts = await prisma.product.findMany({
          where: { pis: config.pis },
          ...(search && { where: { title: { contains: search } } }),
          orderBy: { packet: "asc" },
          include: { ...option },
        });

        return {
          title: config.title,
          data: this.format(filteredProducts),
        };
      })
    );

    return products;
  }
  static format(products: ProductItem[]) {
    const result = products?.map((item: ProductItem) => ({
      ...item,
      brand: item.brand.brandName,
      category: item.category.categoryName,
      images: item.images.map((img) => img.imageUrl) || [],
      video: item.video?.videoUrl || null,
    }));

    return result;
  }

  static async products() {
    return await prisma.product.findMany({
      include: {
        images: { select: { imageUrl: true, id: true } },
        video: { select: { videoUrl: true } },
        brand: { select: { brandName: true } },
        category: { select: { categoryName: true } },
      },
    });
  }
  static async relatedProducts(id: number) {
    const randomProducts = await prisma.$queryRaw<
      { id: number }[]
    >`SELECT id FROM "Product" WHERE id != ${id} ORDER BY RANDOM() LIMIT 6`;

    const ids = randomProducts.map((p) => p.id);

    return await prisma.product.findMany({
      where: { id: { in: ids } },
      include: option,
    });
  }
  static async create(data: ProductStoreType) {
    return await prisma.product.create({ data: data });
  }

  static async update(id: number, data: UpdateProductType) {
    return await prisma.product.update({ where: { id }, data });
  }

  static async findById(id: number) {
    return await prisma.product.findMany({
      where: { id },
      include: { ...option },
    });
  }

  static async updateStatus(id: number, data: UpdateDeliveryStatusType) {
    return await prisma.product.update({
      where: { id },
      data,
      include: { ...option },
    });
  }

  static async updateAllStatus(data: UpdateDeliveryStatusType) {
    await prisma.product.updateMany({ data });
    return await ProductServices.products();
  }

  static async remove(id: number) {
    await prisma.product.delete({ where: { id } });
  }
}
