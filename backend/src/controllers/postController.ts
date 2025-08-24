import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { PostServices } from "../services/PostServices";
import { getIdFromParams } from "../helper";
import { imageUpload } from "./fileController";
import { postSchema } from "../schemas/post.schema";

export const getPosts = async (req: Request, res: Response) => {
  try {
    const result = (await PostServices.allPosts()) || [];
    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storePost = async (req: Request, res: Response) => {
  try {
    const files = req.files as { images?: Express.Multer.File[] };
    const data = postSchema.parse(req.body);

    const post = await PostServices.create(data);

    let postImage = null;
    if (files?.images) {
      postImage = await imageUpload(files?.images, { postId: post.id });
    }

    return SuccessHandler.handle(res, 201, "Post Created Successful!", {
      ...post,
      image: postImage,
    });
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const files = req.files as { images?: Express.Multer.File[] };
    const id = getIdFromParams(req);
    const updateData = postSchema.parse(req.body);

    if (files?.images) {
      await PostServices.removeImage(id);
      await imageUpload(files.images, { postId: id });
    }

    const data = await PostServices.updatePost(id, updateData);

    return SuccessHandler.handle(res, 200, "Post Update Successful", data);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    await PostServices.deletePost(id);
    return SuccessHandler.handle(res, 200, "Delete Post Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
