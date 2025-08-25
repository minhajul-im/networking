import express, { Request, Response } from "express";
import {
  deleteContent,
  getContentById,
  getContents,
  storeContent,
  updateContent,
} from "../controllers/contentController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getContents(req, res);
});

router.get("/reference/:query", async (req: Request, res: Response) => {
  await getContentById(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storeContent(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateContent(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteContent(req, res);
  }
);

export default router;
