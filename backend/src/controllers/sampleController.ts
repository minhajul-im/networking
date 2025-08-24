import { Request, Response } from "express";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ErrorHandler } from "../errors/ErrorHandler";
import { UpdateDeliveryStatus } from "../schemas/product.schema";
import { imageUpload } from "./fileController";
import { getIdFromParams, isEmptyObject } from "../helper";
import {
  StoreSampleSchema,
  UpdateSampleSchema,
} from "../schemas/sample.schema";
import { SampleServices } from "../services/SampleServices";
import { ProductServices } from "../services/ProductServices";

export const getSamples = async (req: Request, res: Response) => {
  try {
    const samples = (await SampleServices.samples()) || [];
    return SuccessHandler.handle(res, 200, "Success", samples);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getSample = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const sample = await SampleServices.findById(id);

    if (!sample) throw Error("Something is wrong!");
    const sampleData = SampleServices.format([sample])[0];
    const products = await ProductServices.getProductsForHome();
    const result = { sample: sampleData, products };

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeSample = async (req: Request, res: Response) => {
  try {
    const data = StoreSampleSchema.parse(req.body);

    const files = req.files as {
      images?: Express.Multer.File[];
    };

    const sample = await SampleServices.create({ ...data, type: "SAMPLE" });
    const sampleId = sample.id;

    if (files?.images && files.images.length > 0) {
      await imageUpload(files.images, {
        sampleId: sampleId ? sampleId : null,
      });
    }

    const getSample = await SampleServices.findById(sampleId);

    if (!getSample) throw Error("Something is wrong!");

    const result = SampleServices.format([getSample])[0];

    return SuccessHandler.handle(res, 201, "Sample created successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateSample = async (req: Request, res: Response) => {
  try {
    const data = UpdateSampleSchema.parse(req.body);

    const files = req.files as {
      images?: Express.Multer.File[];
    };

    const sampleId = getIdFromParams(req);

    if (isEmptyObject(data)) {
      await SampleServices.update(sampleId, data);
    }

    if (files?.images && files.images.length > 0) {
      await imageUpload(files.images, {
        sampleId: sampleId ? sampleId : null,
      });
    }

    const sample = await SampleServices.findById(sampleId);

    if (!sample) throw Error("Something is wrong!");

    const result = SampleServices.format([sample])[0];

    return SuccessHandler.handle(res, 200, "Sample update successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateSampleStatus = async (req: Request, res: Response) => {
  try {
    const data = UpdateDeliveryStatus.parse(req.body);

    const sampleId = getIdFromParams(req);

    const sample = await SampleServices.updateStatus(sampleId, data);
    const result = SampleServices.format([sample])[0];

    return SuccessHandler.handle(res, 200, "Status update successful", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteSample = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await SampleServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete Sample Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
