import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { HeaderAdminType } from "../types/global.type";
import { SuccessHandler } from "../utils/SuccessHandler";
import { AdminServices } from "../services/AdminServices";
import { adminUpdateSchema } from "../schemas/admin.schema";
import { AdminUpdateType } from "../types/admin.type";
import { comparePassword, hashPassword } from "../lib/bcrypt";
import { adminToken } from "../lib/jwt";

export const adminProfile = (req: Request, res: Response) => {
  try {
    const admin = (req.admin as HeaderAdminType) || {};

    return SuccessHandler.handle(res, 200, "Success", admin);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const adminUpdateProfile = async (req: Request, res: Response) => {
  try {
    const { email } = req.admin as HeaderAdminType;

    const updateData = adminUpdateSchema.parse(req.body);

    let passwordChanged = false;

    if (updateData.currentPassword) {
      const admin = await AdminServices.findAdminByEmail(email);

      if (!admin) {
        return MessageError.handle(res, 401, "Invalid Email Credential");
      }
      const valid = await comparePassword(
        updateData.currentPassword,
        admin.password as string
      );

      if (!valid) {
        return MessageError.handle(res, 401, "Invalid Password Credential");
      }
    }

    const data: AdminUpdateType = {};

    if (updateData.name) {
      data.name = updateData.name;
    }
    if (updateData.email) {
      data.email = updateData.email;
    }
    if (updateData.newPassword) {
      const hashed = await hashPassword(updateData.newPassword);
      data.password = hashed;
      passwordChanged = true;
    }

    if (passwordChanged && updateData.newPassword) {
      const token = adminToken({ email, password: updateData.newPassword });
      const admin = await AdminServices.updateAdmin(email, data);

      return SuccessHandler.handle(res, 200, "Profile Update Successful", {
        token,
        admin,
      });
    }

    const admin = await AdminServices.updateAdmin(email, data);

    return SuccessHandler.handle(res, 200, "Profile Update Successful", admin);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
