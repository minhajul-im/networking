import express, { Request, Response } from "express";
import {
  userProfile,
  getUsers,
  userUpdateProfile,
  deleteUser,
  deleteAllUser,
} from "../controllers/userController";
import { userSignup } from "../controllers/authUserController";
import { authUserMiddleware } from "../middlewares/authUserMiddleware";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getUsers(req, res);
});

router.get(
  "/profile",
  authUserMiddleware,
  userProfile as (req: Request, res: Response) => void
);

router.post("/store", async (req: Request, res: Response) => {
  await userSignup(req, res);
});

router.patch(
  "/profile/update",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await userUpdateProfile(req, res);
  }
);

router.delete(
  "/profile/delete",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await deleteUser(req, res);
  }
);

router.get("/delete-all", async (req: Request, res: Response) => {
  await deleteAllUser(req, res);
});

export default router;
