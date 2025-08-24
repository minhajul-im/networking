export interface EmailOrPhoneType {
  email?: string | null;
  phone?: string | null;
}
export interface ContactType {
  contact: string;
}
export interface UserType {
  id: number;
  name: string;
  contact: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSignUpType extends EmailOrPhoneType {
  name: string;
  password: string;
}

export interface UserFormateType extends UserSignUpType {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserUpdateType {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
}
