declare global {
  namespace Express {
    interface Request {
      user?: HeaderUserType;
      admin?: HeaderAdminType;
    }
  }
}

export interface HeaderUserType {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
export interface HeaderAdminType {
  id: number;
  name?: string;
  email: string;
}
