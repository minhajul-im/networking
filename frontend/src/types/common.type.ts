import React from "react";
import { SiteStateType } from "./settings.type";

export type ModalShowType = (
  type: string,
  title?: string,
  size?: string,
  data?: unknown | null
) => void;

export type ImageKeyType = "logo" | "favicon" | "brandThumbnail" | "postImage";
export interface ImageUploadType {
  images: SiteStateType;
  onDeleteFile: (type: ImageKeyType) => void;
  setFileInputRef: (el: HTMLInputElement | null, index: number) => void;
  onUploadFile: (
    event: React.ChangeEvent<HTMLInputElement>,
    type: ImageKeyType
  ) => void;
}

export interface PaginationType {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}
