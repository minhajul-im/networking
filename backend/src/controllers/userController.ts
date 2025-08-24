import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { UserServices } from "../services/UserServices";
import { HeaderUserType } from "../types/global.type";
import { UserFilterSchema, userSchemaUpdate } from "../schemas/user.schema";
import { formateUserData, getIdFromParams } from "../helper";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const data = UserFilterSchema.parse(req.query);
    const { users, total } = await UserServices.getAll(data);

    const totalPages = Math.ceil(total / data.perPage);

    return SuccessHandler.handle(res, 200, "Success", {
      users: users || [],
      pagination: {
        page: data.page || 0,
        perPage: data.perPage || 0,
        total: total || 0,
        totalPages: totalPages || 0,
      },
    });
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteAllUser = async (req: Request, res: Response) => {
  try {
    await UserServices.removeAll();

    return SuccessHandler.handle(
      res,
      200,
      "All users have been deleted successfully."
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const userProfile = (req: Request, res: Response) => {
  try {
    const result = req.user as HeaderUserType;

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const userUpdateProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.user as HeaderUserType;

    const data = userSchemaUpdate.parse(req.body);

    const user = await UserServices.update(id, data);

    return SuccessHandler.handle(
      res,
      200,
      "Profile Update Successful",
      formateUserData(user)
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.user as HeaderUserType;

    await UserServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete User Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteUserByAdmin = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await UserServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete User Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
