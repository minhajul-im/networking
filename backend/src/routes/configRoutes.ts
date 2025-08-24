import express, { Request, Response } from "express";
import {
  getConfig,
  storeConfig,
  updateConfig,
} from "../controllers/configController";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getConfig(req, res);
});

router.post("/store", async (req: Request, res: Response) => {
  await storeConfig(req, res);
});

router.patch("/update", async (req: Request, res: Response) => {
  await updateConfig(req, res);
});

export default router;
