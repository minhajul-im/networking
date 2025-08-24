import { Request, Response } from "express";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ErrorHandler } from "../errors/ErrorHandler";
import { getIdFromParams } from "../helper";
import { FaqServices } from "../services/FaqServices";
import { faqSchema, faqSchemaUpdate } from "../schemas/faq.schema";

export const getFaqs = async (req: Request, res: Response) => {
  try {
    const result = (await FaqServices.getAll()) || [];

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeFaq = async (req: Request, res: Response) => {
  try {
    const data = faqSchema.parse(req.body);
    const result = await FaqServices.create(data);

    return SuccessHandler.handle(res, 201, "FAQ Create Successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateFaq = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const data = faqSchemaUpdate.parse(req.body);

    const result = await FaqServices.update(id, data);

    return SuccessHandler.handle(res, 200, "FAQ Update Successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteFaq = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await FaqServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete FAQ Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
