import { PostSchemaType } from "@/schemas/post.schema";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { ImageUploadType, ModalShowType } from "./common.type";
import {
  ApiResponseWithArray,
  ApiResponseWithObject,
} from "./api.response.type";

export interface PostFormProps extends ImageUploadType {
  onSubmitFn: () => void;
  errors: FieldErrors<PostSchemaType>;
  register: UseFormRegister<PostSchemaType>;
  isPending: boolean;
  content: string;
  setContent: (content: string) => void;
}

export interface PostType {
  id: number;
  title: string;
  content: string;
  author: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  image?: string | null;
}

export interface BlogDetailsType {
  blog: PostType;
  related: BlogType[];
}

export type BlogDetailsTypeResponse = ApiResponseWithObject<BlogDetailsType>;

export interface BlogType {
  id: number;
  title: string;
  author: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  image?: string | null;
}

export interface PostListProps {
  postList: ApiResponseWithArray<PostType>;
  isLoading: boolean;
  onShowModal: ModalShowType;
}
