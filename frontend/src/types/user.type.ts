import { AddressType } from "./address.type";
import { PaginationType } from "./common.type";

export interface UserType {
  id: number;
  name: string;
  contact: string;
  createdAt: Date;
  updatedAt: Date;
}
export interface UserAuthResType {
  token: string;
  user: UserType;
}

export interface UserListType extends UserType {
  address: AddressType[];
}

export interface UserListResponse {
  users: UserListType[];
  pagination: PaginationType;
}
