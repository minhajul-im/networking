import { prisma } from "../lib/prisma";
import { Prisma } from "@prisma/client";
import { FaqCreateType, FaqUpdateType } from "../schemas/faq.schema";

export class FaqServices {
  static async create(data: FaqCreateType) {
    const result = await prisma.faq.create({ data });
    return result;
  }

  static async update(id: number, data: FaqUpdateType) {
    const result = await prisma.faq.update({
      where: { id },
      data,
    });
    return result;
  }

  static async getAll() {
    const result = await prisma.faq.findMany();
    return result;
  }

  static async remove(id: number) {
    await prisma.faq.delete({ where: { id } });
  }
}
