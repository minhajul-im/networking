import { Response } from "express";
import { z } from "zod";
import { Prisma } from "../generated/prisma";

class Common {
  public code: number;
  public status: boolean;

  constructor(code: number, status: boolean) {
    this.code = code;
    this.status = status;
  }
}

class ValidationError extends Common {
  public errors: string[];

  constructor(errors: string[]) {
    super(400, false);
    this.errors = errors;
  }
}

export class AuthError extends Common {
  static handle(
    res: Response,
    code: number,
    message: string,
    userType: string
  ) {
    return res.status(code).json({ status: false, code, message, userType });
  }
}

export class MessageError extends Common {
  public message: string;
  constructor(message: string, code: number = 500) {
    super(code, false);
    this.message = message;
  }

  static handle(res: Response, code: number, message: string) {
    return res.status(code).json(new MessageError(message, code));
  }
}

export class PrismaError {
  static handle(message: string) {
    throw new Prisma.PrismaClientKnownRequestError(message, {
      code: "P2025",
      clientVersion: "6.10.1",
      meta: { modelName: "error", cause: "error" },
    });
  }
}

export class ErrorHandler {
  static handle(error: unknown, res: Response) {
    // ALL ERROR CATCH
    console.error("ALL CATCH-ERROR", error);

    if (error instanceof z.ZodError) {
      const errors = error.errors.map((e) => e.message);
      return res.status(400).json(new ValidationError(errors));
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2025") {
        return res
          .status(400)
          .json(new MessageError("Item is not found or already deleted", 400));
      }

      if (error.code === "P2003") {
        return res
          .status(400)
          .json(
            new MessageError(
              "This item cannot be deleted because it is currently in a user's cart.",
              400
            )
          );
      }
      if (error.code === "P2002") {
        return res
          .status(400)
          .json(
            new MessageError(
              "There is the problem with the database. Please try again later.",
              400
            )
          );
      }

      return res
        .status(400)
        .json(
          new MessageError(
            `Database error: ${error.meta?.cause || error.message}`
          )
        );
    }
    if (error instanceof Prisma.PrismaClientInitializationError) {
      return res
        .status(500)
        .json(new MessageError(`Database connection failed: ${error.message}`));
    }
    return res.status(500).json(new MessageError("Internal server error"));
  }
}
