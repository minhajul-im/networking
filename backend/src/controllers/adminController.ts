import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { HeaderAdminType } from "../types/global.type";
import { SuccessHandler } from "../utils/SuccessHandler";
import { AdminServices } from "../services/AdminServices";
import { adminUpdateSchema } from "../schemas/admin.schema";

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

    const admin = await AdminServices.updateAdmin(email, updateData);

    return SuccessHandler.handle(res, 200, "Profile Update Successful", admin);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
