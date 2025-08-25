import express, { Request, Response } from "express";
import { uploadFileMiddleware } from "../lib/multer";
import {
  deleteSample,
  getSample,
  getSamples,
  storeSample,
  updateSample,
  updateSampleStatus,
} from "../controllers/sampleController";
import { authAdminMiddleware } from "../middlewares/authAdminMiddleware";

const router = express.Router();

const middleware = uploadFileMiddleware.fields([
  { name: "images", maxCount: 5 },
]);

router.get("/", authAdminMiddleware, async (req: Request, res: Response) => {
  await getSamples(req, res);
});

router.get("/:id", async (req: Request, res: Response) => {
  await getSample(req, res);
});

router.post(
  "/store",
  authAdminMiddleware,
  middleware,
  async (req: Request, res: Response) => {
    await storeSample(req, res);
  }
);

router.patch(
  "/update/:id",
  authAdminMiddleware,
  middleware,
  async (req: Request, res: Response) => {
    await updateSample(req, res);
  }
);

router.patch(
  "/update/status/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await updateSampleStatus(req, res);
  }
);

router.delete(
  "/delete/:id",
  authAdminMiddleware,
  async (req: Request, res: Response) => {
    await deleteSample(req, res);
  }
);

export default router;
