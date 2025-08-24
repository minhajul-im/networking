import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { comparePassword, hashPassword } from "../lib/bcrypt";
import { createToken } from "../lib/jwt";
import { UserType } from "../types/user.type";
import { UserServices } from "../services/UserServices";
import {
  userForgotSchema,
  userResetPasswordSchema,
  userSignInSchema,
  userSignUpSchema,
} from "../schemas/user.schema";
import { formateUserData } from "../helper";

export const userSignup = async (req: Request, res: Response) => {
  try {
    const { name, contact, password } = userSignUpSchema.parse(req.body);

    const existing = await UserServices.hasUser(contact);

    if (existing) {
      return MessageError.handle(res, 409, "User already exists!");
    }

    const hashed = await hashPassword(password);
    const data = { name, contact, password: hashed };
    const result = await UserServices.create(data);

    return SuccessHandler.handle(
      res,
      201,
      "User Created Successful!",
      formateUserData(result)
    );
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};

export const userSignin = async (req: Request, res: Response) => {
  try {
    const { contact, password } = userSignInSchema.parse(req.body);

    const user = await UserServices.hasUser(contact);

    if (!user) {
      return MessageError.handle(res, 401, "Invalid Email or Phone");
    }

    const valid = await comparePassword(password, user.password);

    if (!valid) {
      return MessageError.handle(res, 401, "Invalid Password Credential");
    }

    const token = createToken(user as UserType);
    const result = { token, user: formateUserData(user) };

    return SuccessHandler.handle(res, 200, "Signin Successful", result);
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};

export const userResetPassword = async (req: Request, res: Response) => {
  try {
    const { contact, newPassword } = userResetPasswordSchema.parse(req.body);

    const user = await UserServices.hasUser(contact);

    if (!user) {
      return MessageError.handle(res, 401, "Invalid Email or Phone");
    }

    const hashed = await hashPassword(newPassword);

    await UserServices.update(user.id, { password: hashed });

    const token = createToken(user as UserType);
    const result = { token, user: formateUserData(user) };

    return SuccessHandler.handle(res, 200, "Signin Successful", result);
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};

export const userForgot = async (req: Request, res: Response) => {
  try {
    const { contact } = userForgotSchema.parse(req.body);

    const user = await UserServices.hasUser(contact, false);

    if (!user) {
      return MessageError.handle(res, 401, "Invalid Email or Phone");
    }

    return SuccessHandler.handle(res, 200, "Set new password", user);
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};

export const userSignout = async (req: Request, res: Response) => {
  try {
    return SuccessHandler.handle(res, 200, "Signout Successful");
  } catch (error) {
    return ErrorHandler.handle(error, res);
  }
};
