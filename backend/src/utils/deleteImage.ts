import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const deleteImageFile = async (imagePath: string) => {
  try {
    const filename = path.basename(imagePath);

    const filePath = path.join(__dirname, "../../uploads/images", filename);

    await fs.unlink(filePath);
    return true;
  } catch {
    return true;
  }
};

export const deleteVideoFile = async (videoPath: string) => {
  try {
    const filename = path.basename(videoPath);

    const filePath = path.join(__dirname, "../../uploads/videos", filename);

    await fs.unlink(filePath);
    return true;
  } catch {
    return true;
  }
};
