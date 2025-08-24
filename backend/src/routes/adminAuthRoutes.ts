import express, { Request, Response } from "express";

import {
  adminSignin,
  adminSignout,
  adminSignup,
} from "../controllers/authAdminController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.post("/signup", async (req: Request, res: Response) => {
  await adminSignup(req, res);
});

router.post("/signin", async (req: Request, res: Response) => {
  await adminSignin(req, res);
});

router.get(
  "/signout",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await adminSignout(req, res);
  }
);

export default router;
