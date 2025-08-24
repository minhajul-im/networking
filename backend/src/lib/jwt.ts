import jwt from "jsonwebtoken";
import { UserType } from "../types/user.type";
import { AdminSignInType } from "../types/admin.type";

const JWT_EXPIRES_IN_USER = "2y";
const JWT_EXPIRES_IN_ADMIN = "30d";
const JWT_SECRET = (process.env.JWT_SECRET as string) || "ecommerce_jwt_secret";

export const createToken = (user: UserType): string => {
  const { id, name, contact } = user;
  const token = jwt.sign({ id, name, contact }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN_USER,
  });

  return token;
};

export const verifyToken = (token: string): number => {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as UserType;
    return payload.id;
  } catch (error) {
    return 0;
  }
};

export const adminToken = (admin: AdminSignInType): string => {
  const token = jwt.sign(admin, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN_ADMIN,
  });
  return token;
};

export const verifyAdminToken = (token: string): string => {
  const payload = jwt.verify(token, JWT_SECRET) as AdminSignInType;
  return payload.email;
};
