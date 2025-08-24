import express, { Request, Response } from "express";

import {
  getOrders,
  storeOrder,
  deleteOrder,
  updateOrder,
} from "../controllers/orderController";
import { authUserMiddleware } from "../middlewares/authUserMiddleware";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getOrders(req, res);
});

router.post(
  "/store",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await storeOrder(req, res);
  }
);

router.patch("/update/:id", async (req: Request, res: Response) => {
  await updateOrder(req, res);
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteOrder(req, res);
});

export default router;
