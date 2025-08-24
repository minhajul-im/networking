interface Admin {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminAuthData {
  token: string;
  admin: Admin;
}
