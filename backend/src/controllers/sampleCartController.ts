import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { getIdFromParams } from "../helper";
import { UserServices } from "../services/UserServices";
import { sampleCartSchema } from "../schemas/sample-cart.schema";
import { SampleCartServices } from "../services/SampleCartServices";
import { SampleCartItem } from "../types/sample-cart.type";

export const getSampleCart = async (req: Request, res: Response) => {
  try {
    const userId = await UserServices.getUserByToken(req);
    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    const data = await SampleCartServices.getUserId(userId);

    return SuccessHandler.handle(res, 200, "Success", format(data));
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteAllSampleCart = async (req: Request, res: Response) => {
  try {
    await SampleCartServices.removeAll();

    return SuccessHandler.handle(res, 200, "All sample cart delete");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeSampleCart = async (req: Request, res: Response) => {
  try {
    const { sampleId, quantity = 1, price } = sampleCartSchema.parse(req.body);
    const userId = await UserServices.getUserByToken(req);

    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    const newAdd = { sampleId, quantity, userId, price };

    const existing = await SampleCartServices.findSampleId(sampleId, userId);

    if (existing?.length > 0) {
      return MessageError.handle(res, 400, "Sample already in cart");
    }
    const store = await SampleCartServices.add(newAdd);

    const result = format([store])[0];

    return SuccessHandler.handle(res, 201, "Sample added Successful!", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteSampleCart = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const userId = await UserServices.getUserByToken(req);
    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    await SampleCartServices.remove(id, userId);

    return SuccessHandler.handle(res, 200, "Remove Sample Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

const format = (items: SampleCartItem[]) => {
  const result = items?.map((item) => ({
    ...item,
    sample: {
      ...item.sample,
      brand: item.sample.brand.brandName,
      category: item.sample.category.categoryName,
      images: item.sample.images.map((img) => img.imageUrl),
    },
  }));

  return result;
};
