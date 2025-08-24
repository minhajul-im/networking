import express, { Request, Response } from "express";
import {
  deleteBrand,
  getBrands,
  storeBrand,
  updateBrand,
} from "../controllers/brandController";
import { uploadFileMiddleware } from "../lib/multer";

const files = [
  { name: "images", maxCount: 1 },
  { name: "video", maxCount: 1 },
];

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getBrands(req, res);
});

router.post(
  "/store",
  uploadFileMiddleware.fields(files),
  async (req: Request, res: Response) => {
    await storeBrand(req, res);
  }
);

router.patch(
  "/update/:id",
  uploadFileMiddleware.fields(files),
  async (req: Request, res: Response) => {
    await updateBrand(req, res);
  }
);

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteBrand(req, res);
});

export default router;
