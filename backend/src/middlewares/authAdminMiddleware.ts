import { Request, Response, NextFunction } from "express";
import { verifyAdminToken } from "../lib/jwt";
import { AuthError, MessageError } from "../errors/ErrorHandler";
import { HeaderAdminType, HeaderUserType } from "../types/global.type";
import { AdminServices } from "../services/AdminServices";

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
    const email = verifyAdminToken(token);
    const admin = await AdminServices.findAdminByEmail(email);

    if (!admin) {
      return MessageError.handle(res, 401, "User not found");
    }

    const obj: HeaderAdminType = { id: admin.id, email: admin.email };

    if (admin.name) obj.name = admin.name;

    req.admin = obj;

    next();
  } catch (error) {
    return AuthError.handle(res, 401, "Invalid admin token", "admin");
  }
};

export const authAdminMiddleware = authMiddleware as (
  req: Request,
  res: Response,
  next: NextFunction
) => void;
