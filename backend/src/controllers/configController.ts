import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ConfigServices } from "../services/ConfigServices";
import { configSchema, ConfigSchemaType } from "../schemas/config.schema";
import { ConfigTypeResult } from "../types/config.type";

export const getConfig = async (req: Request, res: Response) => {
  try {
    const data = (await ConfigServices.getConfig()) || [];

    const result = format(data)?.[0] || {};

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeConfig = async (req: Request, res: Response) => {
  try {
    const data = configSchema.parse(req.body);
    const result = await ConfigServices.create(data);
    return SuccessHandler.handle(res, 201, "Config Create Successful!", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateConfig = async (req: Request, res: Response) => {
  try {
    const data: ConfigSchemaType = configSchema.parse(req.body);
    const config = await ConfigServices.getConfig();
    const configId = config[0]?.id;
    const result = await ConfigServices.update(configId, data);
    return SuccessHandler.handle(res, 201, "Update Successful!", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

const format = (config: ConfigTypeResult[]) => {
  const result =
    config?.map((item) => ({
      ...item,
      favIcon: item.favIcon?.imageUrl || null,
      siteLogo: item.siteLogo?.imageUrl || null,
    })) || [];

  return result;
};
