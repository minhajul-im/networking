import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { HeaderUserType } from "../types/global.type";
import { AddressServices } from "../services/AddressServices";
import { addressSchema, addressSchemaUpdate } from "../schemas/address.schema";
import { getIdFromParams } from "../helper";
import { AddressTokenType, AddressWithTokenType } from "../types/address.type";
import { UserServices } from "../services/UserServices";

export const getAddresses = async (req: Request, res: Response) => {
  try {
    const result =
      (await AddressServices.getAll({
        search: req.query?.search?.toString(),
      })) || [];

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getUserAddress = async (req: Request, res: Response) => {
  try {
    const user = req.user as HeaderUserType;

    if (user?.id) {
      const userId = Number(user.id);
      const address = (await AddressServices.userAddress(userId)) || [];
      return SuccessHandler.handle(res, 200, "Success", address);
    }

    MessageError.handle(res, 401, "Unauthenticated User");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeAddress = async (req: Request, res: Response) => {
  try {
    const data = addressSchema.parse(req.body);
    const user: AddressTokenType = await UserServices.getUserId(req);

    if (user) data.userId = user.userId;

    const address = await AddressServices.create(data);

    const result: AddressWithTokenType = { address };

    if (user?.token) result.token = user.token;

    return SuccessHandler.handle(
      res,
      201,
      "Address Created Successful!",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateAddress = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const data = addressSchemaUpdate.parse(req.body);

    const address = await AddressServices.update(id, data);

    return SuccessHandler.handle(
      res,
      200,
      "Address Update Successful",
      address
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteAddress = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await AddressServices.remove(id);

    return SuccessHandler.handle(res, 200, "Delete Address Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
