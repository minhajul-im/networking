import express, { Request, Response } from "express";
import { getDashboard } from "../controllers/dashboardController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getDashboard(req, res);
});

export default router;
