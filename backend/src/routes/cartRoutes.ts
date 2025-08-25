import express, { Request, Response } from "express";
import { authUserMiddleware } from "../middlewares/authUserMiddleware";
import {
  deleteAllCart,
  deleteCart,
  getAllCart,
  getCartUser,
  storeCart,
  updateCart,
} from "../controllers/cartController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get(
  "/admin/cart",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await getAllCart(req, res);
  }
);

router.get(
  "/admin/cart/delete-all",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteAllCart(req, res);
  }
);

router.get(
  "/user/cart",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await getCartUser(req, res);
  }
);

router.post(
  "/user/cart/store",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await storeCart(req, res);
  }
);

router.patch(
  "/user/cart/update/:id",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await updateCart(req, res);
  }
);

router.delete(
  "/user/cart/delete/:id",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await deleteCart(req, res);
  }
);

export default router;
