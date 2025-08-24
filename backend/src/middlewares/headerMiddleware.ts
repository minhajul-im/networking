import { Request, Response, NextFunction } from "express";
import { MessageError } from "../errors/ErrorHandler";

export const headerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.path.startsWith("/uploads")) {
    const softwareId = req.get("X-Software-ID");

    if (!softwareId || softwareId !== "ECOMMERCE") {
      return MessageError.handle(
        res,
        400,
        "Invalid or missing X-Software-ID header"
      );
    }

    if (req.method !== "OPTIONS") {
      const accept = req.get("Accept");
      if (!accept?.includes("application/json")) {
        return MessageError.handle(
          res,
          400,
          "Accept header must include application/json"
        );
      }
    }
  }

  next();
};

export const rootMiddleware = headerMiddleware as (
  req: Request,
  res: Response,
  next: NextFunction
) => void;
