import express, { Request, Response } from "express";
import {
  deleteBrand,
  getBrands,
  storeBrand,
  updateBrand,
} from "../controllers/brandController";
import { uploadFileMiddleware } from "../lib/multer";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const files = [
  { name: "images", maxCount: 1 },
  { name: "video", maxCount: 1 },
];

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getBrands(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  uploadFileMiddleware.fields(files),
  async (req: Request, res: Response) => {
    await storeBrand(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  uploadFileMiddleware.fields(files),
  async (req: Request, res: Response) => {
    await updateBrand(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteBrand(req, res);
  }
);

export default router;
