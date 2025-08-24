import express, { Request, Response } from "express";
import { getDashboard } from "../controllers/dashboardController";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getDashboard(req, res);
});

export default router;
