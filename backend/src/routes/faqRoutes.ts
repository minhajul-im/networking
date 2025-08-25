import express, { Request, Response } from "express";
import {
  deleteFaq,
  getFaqs,
  storeFaq,
  updateFaq,
} from "../controllers/faqController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getFaqs(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storeFaq(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateFaq(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteFaq(req, res);
  }
);

export default router;
