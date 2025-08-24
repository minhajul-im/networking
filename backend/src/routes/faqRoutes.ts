import express, { Request, Response } from "express";
import {
  deleteFaq,
  getFaqs,
  storeFaq,
  updateFaq,
} from "../controllers/faqController";

const router = express.Router();

router.get("/", async (req: Request, res: Response) => {
  await getFaqs(req, res);
});

router.post("/store", async (req: Request, res: Response) => {
  await storeFaq(req, res);
});

router.patch("/update/:id", async (req: Request, res: Response) => {
  await updateFaq(req, res);
});

router.delete("/delete/:id", async (req: Request, res: Response) => {
  await deleteFaq(req, res);
});

export default router;
