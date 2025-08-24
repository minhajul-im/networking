import { Request, Response } from "express";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { getIdFromParams, getQueryFromParams, isEmptyObject } from "../helper";
import {
  StoreContentSchema,
  UpdateContentSchema,
} from "../schemas/content.schema";
import { ContentServices } from "../services/ContentServices";

export const getContents = async (req: Request, res: Response) => {
  try {
    const result = (await ContentServices.getAll()) || [];
    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getContentById = async (req: Request, res: Response) => {
  try {
    const query = getQueryFromParams(req);

    if (!query) {
      return MessageError.handle(res, 400, "Content not found");
    }

    const data = await ContentServices.findByQuery(query);
    const result = data?.length > 0 ? data?.[0] : {};

    return SuccessHandler.handle(res, 201, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeContent = async (req: Request, res: Response) => {
  try {
    const data = StoreContentSchema.parse(req.body);
    const result = await ContentServices.create(data);
    return SuccessHandler.handle(
      res,
      201,
      "Content created successfully",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateContent = async (req: Request, res: Response) => {
  try {
    const data = UpdateContentSchema.parse(req.body);
    const contentId = getIdFromParams(req);

    if (!isEmptyObject(data)) {
      return MessageError.handle(res, 400, "No data to update");
    }

    await ContentServices.update(contentId, data);
    const content = await ContentServices.findById(contentId);

    if (!content) {
      return MessageError.handle(res, 400, "Content not found");
    }

    return SuccessHandler.handle(
      res,
      200,
      "Content updated successfully",
      content
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteContent = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    await ContentServices.remove(id);
    return SuccessHandler.handle(res, 200, "Content deleted successfully");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
