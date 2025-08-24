import { Request, Response, Router } from "express";
import { uploadFileMiddleware } from "../lib/multer";
import {
  deleteImage,
  deleteVideo,
  favIconSiteLogoFile,
  getImages,
  getVideos,
  uploadFile,
} from "../controllers/fileController";

const router = Router();

router.post(
  "/upload",
  uploadFileMiddleware.fields([
    { name: "images", maxCount: 5 },
    { name: "video", maxCount: 1 },
  ]),
  async (req: Request, res: Response) => {
    await uploadFile(req, res);
  }
);

router.post(
  "/upload/image",
  uploadFileMiddleware.fields([{ name: "images", maxCount: 2 }]),
  async (req: Request, res: Response) => {
    await favIconSiteLogoFile(req, res);
  }
);

router.get("/images", async (req: Request, res: Response) => {
  await getImages(req, res);
});

router.get("/videos", async (req: Request, res: Response) => {
  await getVideos(req, res);
});

router.delete("/videos/delete/:id", async (req: Request, res: Response) => {
  await deleteVideo(req, res);
});

router.delete("/images/delete/:id", async (req: Request, res: Response) => {
  await deleteImage(req, res);
});

export default router;
