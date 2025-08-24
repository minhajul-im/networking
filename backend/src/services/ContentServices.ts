import { prisma } from "../lib/prisma";
import {
  StoreContentSchemaType,
  UpdateContentSchemaType,
} from "../schemas/content.schema";

export class ContentServices {
  static async getAll() {
    return await prisma.content.findMany();
  }

  static async create(data: StoreContentSchemaType) {
    return await prisma.content.create({ data });
  }

  static async update(id: number, data: UpdateContentSchemaType) {
    return await prisma.content.update({
      where: { id },
      data,
    });
  }

  static async findById(id: number) {
    return await prisma.content.findUnique({
      where: { id },
    });
  }

  static async findByQuery(type: string) {
    return await prisma.content.findMany({
      where: { type },
    });
  }

  static async remove(id: number) {
    await prisma.content.delete({ where: { id } });
  }
}
