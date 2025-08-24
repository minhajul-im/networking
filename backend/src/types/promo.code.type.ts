import {
  PromoCodeSchemaType,
  PromoCodeUpdateSchemaType,
} from "../schemas/promo.code.schema";

export interface PromoCodeType extends PromoCodeSchemaType {
  configId: number;
}

export interface PromoCodeItemType extends PromoCodeType {
  id: number;
}

export interface PromoCodeUpdateType extends PromoCodeUpdateSchemaType {}
