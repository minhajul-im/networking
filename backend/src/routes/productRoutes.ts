import express, { Request, Response } from "express";

import {
  getProduct,
  getProducts,
  storeProduct,
  updateProduct,
  deleteProduct,
  updateDeliveryStatus,
  updateAllDeliveryStatus,
  getProductsHome,
} from "../controllers/productController";
import { uploadFileMiddleware } from "../lib/multer";

const router = express.Router();

const middleware = uploadFileMiddleware.fields([
  { name: "images", maxCount: 5 },
  { name: "video", maxCount: 1 },
]);

router.get("/", async (req: Request, res: Response) => {
  await getProducts(req, res);
});

router.get("/home", async (req: Request, res: Response) => {
  await getProductsHome(req, res);
});

router.get("/:id", async (req: Request, res: Response) => {
  await getProduct(req, res);
});

router.post("/store", middleware, async (req: Request, res: Response) => {
  await storeProduct(req, res);
});

router.patch("/update/all-status", async (req: Request, res: Response) => {
  await updateAllDeliveryStatus(req, res);
});

router.patch("/update/:id", middleware, async (req: Request, res: Response) => {
  await updateProduct(req, res);
});

router.patch("/update/status/:id", async (req: Request, res: Response) => {
  await updateDeliveryStatus(req, res);
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteProduct(req, res);
});

export default router;
