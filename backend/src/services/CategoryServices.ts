import { prisma } from "../lib/prisma";
import { CategoryType } from "../types/category.type";

export class CategoryServices {
  static async createCategory(category: CategoryType) {
    const newCategory = await prisma.category.create({ data: category });
    return newCategory;
  }

  static async findCategoryById(id: number) {
    const category = await prisma.category.findUnique({ where: { id } });
    return category;
  }

  static async updateCategory(id: number, updateData: CategoryType) {
    const category = await prisma.category.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        categoryName: true,
        updatedAt: true,
        createdAt: false,
      },
    });
    return category;
  }

  static async allCategories() {
    const categories = await prisma.category.findMany({
      include: {
        _count: {
          select: { product: true },
        },
      },
    });
    return categories;
  }

  static async deleteCategory(id: number) {
    await prisma.category.delete({ where: { id } });
  }
}
