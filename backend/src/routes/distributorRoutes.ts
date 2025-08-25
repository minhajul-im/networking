import express, { Request, Response } from "express";
import {
  deleteDistributor,
  getDistributors,
  storeDistributor,
  updateDistributor,
} from "../controllers/distributorController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getDistributors(req, res);
});

router.get("/users", async (req: Request, res: Response) => {
  await getDistributors(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await storeDistributor(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateDistributor(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteDistributor(req, res);
  }
);

export default router;
