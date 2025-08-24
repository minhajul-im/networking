import { Request, Response } from "express";
import { ErrorHandler } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { FileServices } from "../services/FileServices";
import { ConfigServices } from "../services/ConfigServices";
import { BrandServices } from "../services/BrandServices";
import { ProductServices } from "../services/ProductServices";
import { SampleServices } from "../services/SampleServices";
import { FaqServices } from "../services/FaqServices";
import { PostServices } from "../services/PostServices";
import { getIdFromParams } from "../helper";

export const getHome = async (req: Request, res: Response) => {
  try {
    const config = (await ConfigServices.getConfig()) || [];
    const configId = config?.[0]?.id || 0;
    const banners = (await FileServices.getBanners(configId)) || [];
    const brands = (await BrandServices.allBrands()) || [];
    const products = (await ProductServices.getProductsForHome()) || [];
    const samples = (await SampleServices.getSampleForHome()) || [];
    const posts = (await PostServices.getHomePosts()) || [];

    const result = { config, banners, brands, products, samples, posts };

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getAllBlogs = async (req: Request, res: Response) => {
  try {
    const result = await PostServices.getAllPosts();

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
export const getBlog = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const blog = await PostServices.findPostById(id);
    const related = await PostServices.getRelatedPosts(id);

    return SuccessHandler.handle(res, 200, "Success", { blog, related });
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const guestConfig = async (req: Request, res: Response) => {
  try {
    const config = (await ConfigServices.guestConfig()) || {};
    const faqs = await FaqServices.getAll();
    const result = { config, faqs };

    return SuccessHandler.handle(res, 200, "Success", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};
