import express, { Request, Response } from "express";
import {
  deleteCategory,
  getCategories,
  storeCategory,
  updateCategory,
} from "../controllers/categoryController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getCategories(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storeCategory(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateCategory(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteCategory(req, res);
  }
);

export default router;
