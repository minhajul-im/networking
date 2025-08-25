import express, { Request, Response } from "express";
import {
  deleteAddress,
  getAddresses,
  getUserAddress,
  storeAddress,
  updateAddress,
} from "../controllers/addressController";
import { authUserMiddleware } from "../middlewares/authUserMiddleware";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getAddresses(req, res);
});

router.get("/user", authUserMiddleware, async (req: Request, res: Response) => {
  await getUserAddress(req, res);
});

router.post(
  "/store",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await storeAddress(req, res);
  }
);

router.patch(
  "/update/:id",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await updateAddress(req, res);
  }
);

router.delete(
  "/delete/:id",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await deleteAddress(req, res);
  }
);

export default router;
