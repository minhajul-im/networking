import express, { Request, Response } from "express";
import {
  deleteDistributor,
  getDistributors,
  storeDistributor,
  updateDistributor,
} from "../controllers/distributorController";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getDistributors(req, res);
});

router.get("/users", async (req: Request, res: Response) => {
  await getDistributors(req, res);
});

router.post("/store", async (req: Request, res: Response) => {
  await storeDistributor(req, res);
});

router.patch("/update/:id", async (req: Request, res: Response) => {
  await updateDistributor(req, res);
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteDistributor(req, res);
});

export default router;
