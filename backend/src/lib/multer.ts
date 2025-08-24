import path from "path";
import multer from "multer";
import { fileURLToPath } from "url";
import { Request } from "express";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storage = multer.diskStorage({
  destination: (req: Request, file, cb) => {
    const type = file.mimetype.startsWith("image/") ? "images" : "videos";
    cb(null, path.join(__dirname, `../../uploads/${type}`));
  },
  filename: (req: Request, file, cb) => {
    const extension = file.originalname.split(".").pop();

    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${uniqueSuffix}.${extension}`);
  },
});

const fileFilter = (
  req: any,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "video/mp4"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, JPG, PNG images, and MP4, videos are allowed"));
  }
};

export const uploadFileMiddleware = multer({
  storage,
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 },
});
