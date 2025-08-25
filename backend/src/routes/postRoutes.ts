import express, { Request, Response } from "express";

import { uploadFileMiddleware } from "../lib/multer";
import {
  deletePost,
  getPosts,
  storePost,
  updatePost,
} from "../controllers/postController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const files = [{ name: "images", maxCount: 1 }];

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getPosts(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  uploadFileMiddleware.fields(files),
  async (req: Request, res: Response) => {
    await storePost(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  uploadFileMiddleware.fields(files),
  async (req: Request, res: Response) => {
    await updatePost(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deletePost(req, res);
  }
);

export default router;
