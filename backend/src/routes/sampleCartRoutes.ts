import express, { Request, Response } from "express";
import { authUserMiddleware } from "../middlewares/authUserMiddleware";
import {
  getSampleCart,
  storeSampleCart,
  deleteSampleCart,
  deleteAllSampleCart,
} from "../controllers/sampleCartController";

const router = express.Router();

router.get("/sample-cart/all", async (req: Request, res: Response) => {
  await deleteAllSampleCart(req, res);
});

router.get(
  "/sample-cart",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await getSampleCart(req, res);
  }
);

router.post(
  "/sample-cart/store",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await storeSampleCart(req, res);
  }
);

router.delete(
  "/sample-cart/delete/:id",
  authUserMiddleware,
  async (req: Request, res: Response) => {
    await deleteSampleCart(req, res);
  }
);

export default router;
