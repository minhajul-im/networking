import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { getIdFromParams } from "../helper";
import { ProductConfigSchema } from "../schemas/product.config.schema";
import { ProductConfigServices } from "../services/ProductConfigServices";

export const getProductConfig = async (req: Request, res: Response) => {
  try {
    const productConfigs =
      (await ProductConfigServices.allProductConfigs()) || [];
    return SuccessHandler.handle(res, 200, "Success", productConfigs);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeProductConfig = async (req: Request, res: Response) => {
  try {
    const { title, limit, pis } = ProductConfigSchema.parse(req.body);
    const result = await ProductConfigServices.createProductConfig({
      title,
      limit,
      pis,
    });
    return SuccessHandler.handle(
      res,
      201,
      "Product Config Create Successful!",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateProductConfig = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const updateData = ProductConfigSchema.parse(req.body);
    const result = await ProductConfigServices.updateProductConfig(
      id,
      updateData
    );
    return SuccessHandler.handle(
      res,
      200,
      "Product Config Update Successful",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteProductConfig = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    await ProductConfigServices.deleteProductConfig(id);
    return SuccessHandler.handle(res, 200, "Delete Product Config Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
