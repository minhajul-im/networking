import express, { Request, Response } from "express";
import {
  userForgot,
  userResetPassword,
  userSignin,
  userSignout,
  userSignup,
} from "../controllers/authUserController";

const router = express.Router();

router.post("/signup", async (req: Request, res: Response) => {
  await userSignup(req, res);
});

router.post("/signin", async (req: Request, res: Response) => {
  await userSignin(req, res);
});

router.post("/forgot", async (req: Request, res: Response) => {
  await userForgot(req, res);
});

router.post("/reset", async (req: Request, res: Response) => {
  await userResetPassword(req, res);
});

router.get("/signout", async (req: Request, res: Response) => {
  await userSignout(req, res);
});

export default router;
