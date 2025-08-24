import express, { Request, Response } from "express";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";
import {
  adminProfile,
  adminUpdateProfile,
} from "../controllers/adminController";
import { deleteUserByAdmin } from "../controllers/userController";

const router = express.Router();

router.get(
  "/profile",
  authAdminMiddleware,
  adminProfile as (req: Request, res: Response) => void
);

router.patch(
  "/profile/update",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await adminUpdateProfile(req, res);
  }
);

router.delete(
  "/users/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteUserByAdmin(req, res);
  }
);

export default router;
