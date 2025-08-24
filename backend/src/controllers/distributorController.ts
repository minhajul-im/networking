import { Request, Response } from "express";
import { SuccessHandler } from "../utils/SuccessHandler";
import { ErrorHandler } from "../errors/ErrorHandler";
import { getIdFromParams } from "../helper";
import {
  distributorSchema,
  distributorUpdateSchema,
} from "../schemas/distributor.schema";
import { DistributorServices } from "../services/DistributorServices";
import { DistributorFilterType } from "../types/distributor.type";

export const getDistributors = async (req: Request, res: Response) => {
  try {
    const filter: DistributorFilterType = {
      type: req.query.type as string | undefined,
      status: req.query.status as string | undefined,
      search: req.query.thana as string | undefined,
    };

    const result = (await DistributorServices.getAll(filter)) || [];

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeDistributor = async (req: Request, res: Response) => {
  try {
    const data = distributorSchema.parse(req.body);
    const result = await DistributorServices.create(data);

    return SuccessHandler.handle(
      res,
      201,
      "Distributor Create Successful",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateDistributor = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const data = distributorUpdateSchema.parse(req.body);

    const result = await DistributorServices.update(id, data);

    return SuccessHandler.handle(
      res,
      200,
      "Distributor Update Successful",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteDistributor = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await DistributorServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete Distributor Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
