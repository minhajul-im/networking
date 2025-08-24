import { prisma } from "../lib/prisma";
import { ConfigSchemaType } from "../schemas/config.schema";

export class ConfigServices {
  static async create(config: ConfigSchemaType) {
    const configData = await prisma.config.create({ data: config });
    return configData;
  }

  static async guestConfig() {
    const config = await prisma.config.findMany({
      include: {
        favIcon: { select: { imageUrl: true } },
        siteLogo: { select: { imageUrl: true } },
      },
    });

    const result = config?.map((item) => ({
      ...item,
      favIcon: item.favIcon?.imageUrl || null,
      siteLogo: item.siteLogo?.imageUrl || null,
    }));

    return result?.[0];
  }

  static async getConfig() {
    const config = await prisma.config.findMany({
      include: {
        favIcon: { select: { imageUrl: true } },
        siteLogo: { select: { imageUrl: true } },
        promotionalBanner: { select: { imageUrl: true, id: true } },
      },
    });
    return config;
  }

  static async getIdByConfig(id: number) {
    const config = await prisma.config.findUnique({
      where: { id },
      include: {
        favIcon: { select: { imageUrl: true } },
        siteLogo: { select: { imageUrl: true } },
        promotionalBanner: { select: { imageUrl: true, id: true } },
      },
    });
    return config;
  }

  static async update(id: number, config: ConfigSchemaType) {
    const result = await prisma.config.update({
      where: { id },
      data: config,
    });
    return result;
  }
}
