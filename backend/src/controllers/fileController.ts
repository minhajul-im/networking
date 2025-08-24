import { Request, Response } from "express";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { FileServices } from "../services/FileServices";
import { ImageStoreMultiType, VideoType } from "../types/file.type";
import { getIdFromParams } from "../helper";
import { ConfigServices } from "../services/ConfigServices";
import { deleteImageFile, deleteVideoFile } from "../utils/deleteImage";

const baseUrl = `${process.env.BASE_URL}/uploads`;

export const getImages = async (req: Request, res: Response) => {
  try {
    const images = (await FileServices.allImage()) || [];

    return SuccessHandler.handle(res, 200, "Success", images);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getVideos = async (req: Request, res: Response) => {
  try {
    const videos = (await FileServices.allVideo()) || [];

    return SuccessHandler.handle(res, 200, "Success", videos);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteVideo = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    const video = await FileServices.getVideoById(id);

    const videoPath = video?.videoUrl;

    if (videoPath) {
      await deleteVideoFile(videoPath);
    }

    await FileServices.deleteVideo(id);

    return SuccessHandler.handle(res, 200, "Delete Video Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteImage = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    const image = await FileServices.getImageById(id);

    const imagePath = image?.imageUrl;
    if (imagePath) {
      await deleteImageFile(imagePath);
    }

    await FileServices.deleteImage(id);

    return SuccessHandler.handle(res, 200, "Delete Image Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const uploadFile = async (req: Request, res: Response) => {
  const files = req.files as {
    images?: Express.Multer.File[];
    video?: Express.Multer.File[];
  };

  const {
    configId = null,
    productId = null,
    categoryId = null,
    brandId = null,
    imageType = null,
  } = req.body || {};

  try {
    if (files?.video && files.video.length > 0) {
      const videoUrl = await videoUpload(files.video[0], {
        productId: productId ? parseInt(productId) : null,
        categoryId: categoryId ? parseInt(categoryId) : null,
        brandId: brandId ? parseInt(brandId) : null,
      });
      return SuccessHandler.handle(res, 201, "Video Upload Successful!", {
        videoUrl,
      });
    }

    if (files?.images && files.images.length > 0) {
      const imageUrls = await imageUpload(files.images, {
        configId: configId ? parseInt(configId) : null,
        productId: productId ? parseInt(productId) : null,
        imageType,
      });
      return SuccessHandler.handle(
        res,
        201,
        "Images Upload Successful!",
        imageUrls
      );
    }

    return MessageError.handle(res, 400, "No files uploaded");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const favIconSiteLogoFile = async (req: Request, res: Response) => {
  const files = req.files as { images?: Express.Multer.File[] };
  const { imageTypes } = req.body;

  try {
    if (!files?.images || files.images.length === 0) {
      return MessageError.handle(res, 400, "No files uploaded");
    }

    const imageUrls = files.images.map((file, index) => ({
      url: `${baseUrl}/images/${file.filename}`,
      type: imageTypes[index],
    }));

    const configId = parseInt(req.body.configId);

    const config = await ConfigServices.getIdByConfig(configId);

    if (!config) {
      return MessageError.handle(res, 400, "Config not found");
    }

    const dbOperations = imageUrls.map(async (image) => {
      const imageData: ImageStoreMultiType = {
        imageUrl: image.url,
      };

      if (image.type === "logo") {
        await FileServices.removeSiteLogo(configId);
        imageData.siteLogoConfigId = configId;
        const imagePath = config?.siteLogo?.imageUrl;
        if (imagePath) {
          await deleteImageFile(imagePath);
        }
      } else if (image.type === "favicon") {
        await FileServices.removeFavIcon(configId);
        imageData.favIconConfigId = configId;
        const imagePath = config?.favIcon?.imageUrl;
        if (imagePath) {
          await deleteImageFile(imagePath);
        }
      }

      return FileServices.storeMultiImages([imageData]);
    });

    await Promise.all(dbOperations);

    return SuccessHandler.handle(res, 201, "Images Upload Successful!");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const imageUpload = async (
  files: Express.Multer.File[],
  options: {
    configId?: number | null;
    brandId?: number | null;
    productId?: number | null;
    sampleId?: number | null;
    postId?: number | null;
    imageType?: string | null;
  }
): Promise<string[]> => {
  const { configId, productId, imageType, sampleId, brandId, postId } = options;

  const imageUrls = files?.map((file) => `${baseUrl}/images/${file.filename}`);

  const imageData = imageUrls.map((imageUrl: string) => {
    let data: ImageStoreMultiType = { imageUrl };

    if (
      configId &&
      imageType === "SITE-LOGO" &&
      imageUrls.indexOf(imageUrl) === 0
    ) {
      data.siteLogoConfigId = configId;
    } else if (
      configId &&
      imageType === "FAV-ICON" &&
      imageUrls.indexOf(imageUrl) === 0
    ) {
      data.favIconConfigId = configId;
    } else if (configId) {
      data.configId = configId;
    } else if (brandId) {
      data.brandId = brandId;
    } else if (productId) {
      data.productId = productId;
    } else if (postId) {
      data.postId = postId;
    } else if (sampleId) {
      data.sampleId = sampleId;
    }
    return data;
  });

  await FileServices.storeMultiImages(imageData);
  return imageUrls;
};

export const videoUpload = async (
  file: Express.Multer.File,
  options: {
    productId?: number | null;
    categoryId?: number | null;
    brandId?: number | null;
  }
): Promise<string> => {
  const { productId, categoryId, brandId } = options;

  const videoUrl = `${baseUrl}/videos/${file.filename}`;
  const videoData: VideoType = { videoUrl };

  if (productId) {
    videoData.productId = productId;
  } else if (categoryId) {
    videoData.categoryId = categoryId;
  } else if (brandId) {
    videoData.brandId = brandId;
  }

  await FileServices.storeVideo(videoData);
  return videoUrl;
};
