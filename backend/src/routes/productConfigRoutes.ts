import express, { Request, Response } from "express";

import {
  deleteProductConfig,
  getProductConfig,
  storeProductConfig,
  updateProductConfig,
} from "../controllers/productConfigController";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getProductConfig(req, res);
});

router.post("/store", async (req: Request, res: Response) => {
  await storeProductConfig(req, res);
});

router.patch("/update/:id", async (req: Request, res: Response) => {
  await updateProductConfig(req, res);
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteProductConfig(req, res);
});

export default router;
