export interface AddressType {
  id: number;
  userId: number;
  fullName: string;
  contact: string;
  city: number;
  address: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AddressWithTokenType {
  address: AddressType;
  token?: string;
}

export interface AddressTokenType {
  userId: number;
  token?: string;
}
export interface AddressTypeUpdate {
  userId?: number;
  fullName?: string;
  contact?: string;
  city?: string;
  address?: string;
}
