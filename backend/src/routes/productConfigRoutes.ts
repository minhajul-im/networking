import express, { Request, Response } from "express";

import {
  deleteProductConfig,
  getProductConfig,
  storeProductConfig,
  updateProductConfig,
} from "../controllers/productConfigController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getProductConfig(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storeProductConfig(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateProductConfig(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteProductConfig(req, res);
  }
);

export default router;
