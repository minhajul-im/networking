import { prisma } from "../lib/prisma";
import {
  DistributorCreateType,
  DistributorUpdateType,
} from "../schemas/distributor.schema";
import { DistributorFilterType } from "../types/distributor.type";

export class DistributorServices {
  static async create(data: DistributorCreateType) {
    const result = await prisma.distributor.create({ data });
    return result;
  }

  static async update(id: number, data: DistributorUpdateType) {
    const result = await prisma.distributor.update({
      where: { id },
      data,
    });
    return result;
  }
  static async getAll(filter?: DistributorFilterType) {
    const result = await prisma.distributor.findMany({
      where: {
        ...(filter?.type && { type: filter.type }),
        ...(filter?.status && { status: filter.status }),
        ...(filter?.search && {
          OR: [
            { name: { contains: filter.search, mode: "insensitive" } },
            { phone: { contains: filter.search, mode: "insensitive" } },
            { thana: { contains: filter.search, mode: "insensitive" } },
            { district: { contains: filter.search, mode: "insensitive" } },
            { uniqueId: { contains: filter.search, mode: "insensitive" } },
          ],
        }),
      },
    });
    return result;
  }

  static async remove(id: number) {
    await prisma.distributor.delete({ where: { id } });
  }
}
