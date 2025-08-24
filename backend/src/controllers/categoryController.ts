import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { getIdFromParams } from "../helper";
import { CategoryServices } from "../services/CategoryServices";
import { categorySchema } from "../schemas/category.schema";
import { CategoryTypeResult } from "../types/category.type";

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = (await CategoryServices.allCategories()) || [];

    const result = categoryFormat(categories);

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeCategory = async (req: Request, res: Response) => {
  try {
    const { categoryName } = categorySchema.parse(req.body);
    const result = await CategoryServices.createCategory({ categoryName });
    return SuccessHandler.handle(
      res,
      201,
      "Category Create Successful!",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const updateData = categorySchema.parse(req.body);

    const result = await CategoryServices.updateCategory(id, updateData);

    return SuccessHandler.handle(
      res,
      200,
      "Category Update Successful",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);

    await CategoryServices.deleteCategory(id);

    return SuccessHandler.handle(res, 200, "Delete Category Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

const categoryFormat = (categories: CategoryTypeResult[]) => {
  return (
    categories?.map((item) => {
      const { _count, ...rest } = item;

      return {
        ...rest,
        totalProducts: _count?.product,
      };
    }) || []
  );
};
