import { prisma } from "../lib/prisma";
import { AdminType, AdminUpdateType } from "../types/admin.type";

export class AdminServices {
  static async createAmin(user: AdminType) {
    const newUser = await prisma.admin.create({ data: user });
    return newUser;
  }

  static async findAdminByEmail(email: string) {
    const admin = await prisma.admin.findUnique({ where: { email } });

    return admin;
  }
  static async updateAdmin(email: string, updateData: AdminUpdateType) {
    const admin = await prisma.admin.update({
      where: { email },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        updatedAt: true,
        password: false,
        createdAt: false,
      },
    });

    return admin;
  }
}
