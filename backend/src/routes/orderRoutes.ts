import express, { Request, Response } from "express";

import {
  getOrders,
  storeOrder,
  deleteOrder,
  updateOrder,
} from "../controllers/orderController";
import { authUserMiddleware } from "../middlewares/authUserMiddleware";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getOrders(req, res);
});

router.post(
  "/store",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await storeOrder(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateOrder(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteOrder(req, res);
  }
);

export default router;
