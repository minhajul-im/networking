import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../lib/jwt";
import { AuthError, MessageError } from "../errors/ErrorHandler";
import { UserServices } from "../services/UserServices";
import { HeaderUserType } from "../types/global.type";
import { formateUserData } from "../helper";

interface AuthRequest extends Request {
  user?: HeaderUserType;
}

const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return MessageError.handle(res, 401, "No token provided");
  }

  try {
    const id = verifyToken(token);
    const user = await UserServices.findUserById(id);

    if (!user) {
      return AuthError.handle(res, 401, "User not found", "user");
    }

    req.user = formateUserData(user);

    next();
  } catch (error) {
    return AuthError.handle(res, 401, "Invalid user token", "user");
  }
};

export const authUserMiddleware = authMiddleware as (
  req: Request,
  res: Response,
  next: NextFunction
) => void;
