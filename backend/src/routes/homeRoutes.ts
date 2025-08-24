import express, { Request, Response } from "express";
import {
  getAllBlogs,
  getBlog,
  getHome,
  guestConfig,
} from "../controllers/homeController";

const router = express.Router();

router.get("/check-server", (req: Request, res: Response) => {
  res.status(200).json({ status: false, code: 200, message: "Success" });
});

router.get("/home", async (req: Request, res: Response) => {
  await getHome(req, res);
});

router.get("/all-blog", async (req: Request, res: Response) => {
  await getAllBlogs(req, res);
});

router.get("/all-blog/:id", async (req: Request, res: Response) => {
  await getBlog(req, res);
});

router.get("/guest-config", async (req: Request, res: Response) => {
  await guestConfig(req, res);
});

export default router;
