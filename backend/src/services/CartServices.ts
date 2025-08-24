import { prisma } from "../lib/prisma";
import { CartAddType } from "../types/cart.type";

const productInclude = {
  include: {
    images: { select: { imageUrl: true } },
    video: { select: { videoUrl: true } },
    brand: { select: { brandName: true } },
    category: { select: { categoryName: true } },
  },
};

export class CartServices {
  static async addToCart(cart: CartAddType) {
    const addCart = await prisma.cart.create({ data: cart });
    return addCart;
  }

  static async getCartByUserId(userId: number) {
    return await prisma.cart.findMany({
      where: { userId },
      include: { product: productInclude },
    });
  }

  static async getCartByProductId(productId: number) {
    return await prisma.cart.findMany({
      where: { productId },
      include: { product: productInclude },
    });
  }

  static async allCart() {
    return await prisma.cart.findMany({
      include: { product: productInclude },
    });
  }

  static async removeAllCart() {
    return await prisma.cart.deleteMany();
  }

  static async findCartByProductId(productId: number, userId: number) {
    const cart = await prisma.cart.findMany({ where: { productId, userId } });
    return cart;
  }

  static async updateCart(id: number, userId: number, quantity: number) {
    const cart = await prisma.cart.update({
      where: { id, userId },
      data: { quantity },
    });
    return cart;
  }

  static async deleteCart(id: number, userId: number) {
    await prisma.cart.delete({ where: { id, userId } });
  }
}
