import { Prisma } from "../generated/prisma";
import { prisma } from "../lib/prisma";
import {
  AddressCreateType,
  AddressUpdateType,
} from "../schemas/address.schema";

export class AddressServices {
  static async create(data: AddressCreateType) {
    const result = await prisma.address.create({ data });
    return result;
  }

  static async update(id: number, data: AddressUpdateType) {
    const result = await prisma.address.update({
      where: { id },
      data,
    });
    return result;
  }

  static async getAll(filters?: { search?: string }) {
    const whereClause: Prisma.AddressWhereInput = {};

    if (filters?.search) {
      whereClause.OR = [
        { fullName: { contains: filters.search, mode: "insensitive" } },
        { contact: { contains: filters.search, mode: "insensitive" } },
      ];
    }
    const result = await prisma.address.findMany({ where: whereClause });
    return result;
  }

  static async remove(id: number) {
    await prisma.address.delete({ where: { id } });
  }

  static async userAddress(userId: number) {
    const result = await prisma.address.findMany({ where: { userId } });
    return result;
  }
}
