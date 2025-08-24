import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { comparePassword, hashPassword } from "../lib/bcrypt";
import { adminToken } from "../lib/jwt";
import { AdminServices } from "../services/AdminServices";
import { adminSchema, adminSigninSchema } from "../schemas/admin.schema";

export const adminSignin = async (req: Request, res: Response) => {
  try {
    const { email, password } = adminSigninSchema.parse(req.body);

    const admin = await AdminServices.findAdminByEmail(email);

    if (!admin) {
      return MessageError.handle(res, 401, "Invalid Email Credential");
    }

    const valid = await comparePassword(password, admin.password as string);

    if (!valid) {
      return MessageError.handle(res, 401, "Invalid Password Credential");
    }

    const token = adminToken({ email, password });

    const result = {
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
      },
    };

    return SuccessHandler.handle(res, 200, "Signin Successful", result);
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};

export const adminSignup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = adminSchema.parse(req.body);

    const existing = await AdminServices.findAdminByEmail(email);

    if (existing) {
      const mgs = `Admin with email ${email} already exists!`;
      return MessageError.handle(res, 409, mgs);
    }

    const hashed = await hashPassword(password);
    const data = { name, email, password: hashed };

    await AdminServices.createAmin(data);

    return SuccessHandler.handle(res, 200, "Signup Successful");
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};

export const adminSignout = async (req: Request, res: Response) => {
  try {
    return SuccessHandler.handle(res, 200, "Signout Successful");
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};
