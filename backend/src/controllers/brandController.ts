import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { BrandServices } from "../services/BrandServices";
import { brandSchema } from "../schemas/brand.schema";
import { getIdFromParams } from "../helper";
import { imageUpload, videoUpload } from "./fileController";
import { deleteImageFile, deleteVideoFile } from "../utils/deleteImage";

export const getBrands = async (req: Request, res: Response) => {
  try {
    const result = (await BrandServices.allBrands()) || [];

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeBrand = async (req: Request, res: Response) => {
  try {
    const files = req.files as {
      video?: Express.Multer.File[];
      images?: Express.Multer.File[];
    };

    const { brandName } = brandSchema.parse(req.body);

    let video = null;
    let brandThumbnail = null;

    const brand = await BrandServices.create({ brandName });

    if (files?.video) {
      video = await videoUpload(files.video[0], {
        brandId: brand.id,
      });
    }

    if (files?.images) {
      brandThumbnail = await imageUpload(files.images, {
        brandId: brand.id,
      });
    }
    return SuccessHandler.handle(res, 201, "Brand Created Successful!", {
      ...brand,
      video,
      brandThumbnail,
    });
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateBrand = async (req: Request, res: Response) => {
  try {
    const files = req.files as {
      video?: Express.Multer.File[];
      images?: Express.Multer.File[];
    };
    const id = getIdFromParams(req);
    const updateData = brandSchema.parse(req.body);
    const brand = await BrandServices.findBrandById(id);

    if (!brand) {
      return MessageError.handle(res, 400, "Brand not found");
    }

    if (files?.video) {
      await BrandServices.removeVideo(id);
      await videoUpload(files.video[0], { brandId: id });
      const videoPath = brand?.videos?.videoUrl;
      if (videoPath) {
        await deleteVideoFile(videoPath);
      }
    }

    if (files?.images) {
      await BrandServices.removeImage(id);
      await imageUpload(files.images, {
        brandId: id,
      });
      const imagePath = brand?.brandThumbnail?.imageUrl;
      if (imagePath) {
        await deleteImageFile(imagePath);
      }
    }

    const data = await BrandServices.updateBrand(id, updateData);

    const result = BrandServices.format([data])[0];

    return SuccessHandler.handle(res, 200, "Brand Update Successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteBrand = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const brand = await BrandServices.findBrandById(id);
    if (!brand) {
      return MessageError.handle(res, 400, "Brand not found");
    }
    const videoPath = brand?.videos?.videoUrl;
    if (videoPath) {
      await BrandServices.removeVideo(id);
      await deleteVideoFile(videoPath);
    }
    const imagePath = brand?.brandThumbnail?.imageUrl;
    if (imagePath) {
      await BrandServices.removeImage(id);
      await deleteImageFile(imagePath);
    }
    await BrandServices.deleteBrand(id);

    return SuccessHandler.handle(res, 200, "Delete Brand Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
