import path from "path";
import express, { Response } from "express";

const appRoot = process.cwd();
const uploadsPath = path.join(appRoot, "uploads");

export const fileServeMiddleware = express.static(uploadsPath, {
  setHeaders: (res: Response, path: string) => {
    if (path.endsWith(".mp4")) {
      res.set("Content-Type", "video/mp4");
    }
  },
});
