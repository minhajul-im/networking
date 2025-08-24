import express, { Request, Response } from "express";
import {
  deleteCategory,
  getCategories,
  storeCategory,
  updateCategory,
} from "../controllers/categoryController";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getCategories(req, res);
});

router.post("/store", async (req: Request, res: Response) => {
  await storeCategory(req, res);
});

router.patch("/update/:id", async (req: Request, res: Response) => {
  await updateCategory(req, res);
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteCategory(req, res);
});

export default router;
