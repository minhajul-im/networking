import { CONTENT_TYPES } from "@/constant";
import { ApiResponseWithObject } from "./api.response.type";

export interface ContentType {
  id: number;
  metaTitle: string;
  metaDescription: string;
  content: string;
  type: (typeof CONTENT_TYPES)[number];
  createdAt: string;
  updatedAt: string;
}

export type ContentResponseType = ApiResponseWithObject<ContentType>;
