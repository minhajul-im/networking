import express, { Request, Response } from "express";
import {
  getConfig,
  storeConfig,
  updateConfig,
} from "../controllers/configController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getConfig(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storeConfig(req, res);
  }
);

router.patch(
  "/update",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateConfig(req, res);
  }
);

export default router;
