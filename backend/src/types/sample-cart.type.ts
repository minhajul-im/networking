import { SampleCartSchemeType } from "../schemas/sample-cart.schema";
import { SampleItemType } from "./sample.type";

export interface SampleCartAddType extends SampleCartSchemeType {
  userId: number;
}

export interface SampleCartType {
  id: number;
  quantity: number;
  sampleId: number;
  userId: number;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface SampleCartItem extends SampleCartType {
  sample: SampleItemType;
}
