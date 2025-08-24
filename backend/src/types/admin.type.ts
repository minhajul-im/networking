export interface AdminType {
  name: string;
  email: string;
  password: string;
}

export interface AdminUpdateType {
  name?: string;
  email?: string;
  password?: string;
}
export interface AdminSignInType {
  email: string;
  password: string;
}
