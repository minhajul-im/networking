import express, { Request, Response } from "express";
import {
  deletePromoCode,
  getPromoCodes,
  storePromoCode,
  updatePromoCode,
  updateStatusPromoCode,
  usePromoCode,
} from "../controllers/promoCodeController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getPromoCodes(req, res);
});

router.post("/use", async (req: Request, res: Response) => {
  await usePromoCode(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storePromoCode(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updatePromoCode(req, res);
  }
);

router.patch(
  "/update-status/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateStatusPromoCode(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deletePromoCode(req, res);
  }
);

export default router;
