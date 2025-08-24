import { Request, Response } from "express";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import {
  StoreProductSchema,
  UpdateDeliveryStatus,
  UpdateProductSchema,
} from "../schemas/product.schema";
import { ProductServices } from "../services/ProductServices";
import { imageUpload, videoUpload } from "./fileController";
import { getIdFromParams, isEmptyObject } from "../helper";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = (await ProductServices.products()) || [];

    return SuccessHandler.handle(res, 200, "Success", products);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getProductsHome = async (req: Request, res: Response) => {
  try {
    const result = await ProductServices.getProducts(
      req.query?.search?.toString()
    );

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const products = await ProductServices.findById(id);

    const related = await ProductServices.relatedProducts(id);

    const result1 = ProductServices.format(products)[0];
    const result2 = ProductServices.format(related);

    const result = { product: result1, products: result2 };
    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeProduct = async (req: Request, res: Response) => {
  try {
    const data = StoreProductSchema.parse(req.body);

    const files = req.files as {
      images?: Express.Multer.File[];
      video?: Express.Multer.File[];
    };

    const product = await ProductServices.create({ ...data, type: "PRODUCT" });
    const productId = product.id;

    if (files?.video && files.video.length > 0) {
      await videoUpload(files.video[0], {
        productId: productId ? productId : null,
      });
    }

    if (files?.images && files.images.length > 0) {
      await imageUpload(files.images, {
        productId: productId ? productId : null,
      });
    }

    const products = await ProductServices.findById(productId);

    return SuccessHandler.handle(
      res,
      201,
      "Product created successful",
      products[0]
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const data = UpdateProductSchema.parse(req.body);

    const files = req.files as {
      images?: Express.Multer.File[];
      video?: Express.Multer.File[];
    };

    const productId = getIdFromParams(req);

    if (!productId) {
      return MessageError.handle(res, 400, "Product not found");
    }

    if (isEmptyObject(data)) {
      await ProductServices.update(productId, data);
    }

    if (files?.video && files.video.length > 0) {
      await videoUpload(files.video[0], {
        productId: productId ? productId : null,
      });
    }

    if (files?.images && files.images.length > 0) {
      await imageUpload(files.images, {
        productId: productId ? productId : null,
      });
    }

    const products = await ProductServices.findById(productId);

    return SuccessHandler.handle(
      res,
      200,
      "Product update successful",
      products[0]
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateDeliveryStatus = async (req: Request, res: Response) => {
  try {
    const data = UpdateDeliveryStatus.parse(req.body);

    const productId = getIdFromParams(req);

    await ProductServices.updateStatus(productId, data);

    return SuccessHandler.handle(res, 200, "Status update successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateAllDeliveryStatus = async (req: Request, res: Response) => {
  try {
    const data = UpdateDeliveryStatus.parse(req.body);

    await ProductServices.updateAllStatus(data);

    return SuccessHandler.handle(res, 200, "Delivery status successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await ProductServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete Product Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
