import { Request } from "express";
import { prisma } from "../lib/prisma";
import { UserType, UserUpdateType } from "../types/user.type";
import { createToken, verifyToken } from "../lib/jwt";
import { hashPassword } from "../lib/bcrypt";
import { UserFilterType, UserSignUpType } from "../schemas/user.schema";

export class UserServices {
  static async create(data: UserSignUpType) {
    const user = await prisma.user.create({ data });
    return user;
  }

  static async hasUser(contact: string, withPassword: boolean = true) {
    const user = await prisma.user.findUnique({
      where: { contact },
      select: {
        password: withPassword,
        contact: true,
        id: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    return user;
  }

  static async update(id: number, data: UserUpdateType) {
    const user = await prisma.user.update({ where: { id }, data });
    return user;
  }

  static async remove(id: number) {
    const user = await prisma.user.delete({ where: { id } });
    return user;
  }

  static async getAll(filters: UserFilterType = { page: 1, perPage: 10 }) {
    const where: any = {};

    if (filters?.contact) {
      where.contact = {
        contains: filters.contact,
        mode: "insensitive",
      };
    }

    const page = filters?.page || 1;
    const perPage = filters?.perPage || 10;
    const skip = (page - 1) * perPage;

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        contact: true,
        createdAt: true,
        updatedAt: true,
        address: true,
      },
      skip,
      take: perPage,
    });

    const total = await prisma.user.count({ where });

    return { users, total };
  }

  static async removeAll() {
    await prisma.user.deleteMany();
  }

  static async findUserById(id: number) {
    const user = await prisma.user.findUnique({ where: { id } });
    return user;
  }

  static async defaultCreateUser(req: Request) {
    const { fullName, contact } = req.body;
    const hashed = await hashPassword(contact);

    const user = { name: fullName, contact, password: hashed };
    const result = await UserServices.create(user);
    return result;
  }

  static async getUserByToken(req: Request) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return null;

    const id = verifyToken(token);
    if (!id) return null;

    const user = await UserServices.findUserById(id);
    return user?.id;
  }

  static async getUserId(req: Request) {
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      const id = await UserServices.getUserByToken(req);
      if (id) return { userId: id };
    }

    const existUser = await UserServices.hasUser(req.body.contact);

    if (existUser) {
      const tokenCreate = createToken(existUser as UserType);
      return { userId: existUser.id, token: tokenCreate };
    }

    const user = await UserServices.defaultCreateUser(req);
    const tokenCreate = createToken(user as UserType);
    return { userId: user.id, token: tokenCreate };
  }
}
