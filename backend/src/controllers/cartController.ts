import { Request, Response } from "express";
import { ErrorHandler, MessageError } from "../errors/ErrorHandler";
import { SuccessHandler } from "../utils/SuccessHandler";
import { getIdFromParams } from "../helper";
import { CartServices } from "../services/CartServices";
import { cartSchema, updateCartSchema } from "../schemas/cart.schema";
import { UserServices } from "../services/UserServices";
import { CartItem } from "../types/cart.type";

export const getAllCart = async (req: Request, res: Response) => {
  try {
    const carts = await CartServices.allCart();

    return SuccessHandler.handle(
      res,
      200,
      "Success",
      formateCartProduct(carts)
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteAllCart = async (req: Request, res: Response) => {
  try {
    await CartServices.removeAllCart();

    return SuccessHandler.handle(res, 200, "All cart items deleted");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const getCartUser = async (req: Request, res: Response) => {
  try {
    const userId = await UserServices.getUserByToken(req);
    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    const cart = await CartServices.getCartByUserId(userId);

    return SuccessHandler.handle(res, 200, "Success", formateCartProduct(cart));
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const storeCart = async (req: Request, res: Response) => {
  try {
    const { productId, quantity = 1 } = cartSchema.parse(req.body);
    const userId = await UserServices.getUserByToken(req);

    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    const newAdd = { productId, quantity, userId };

    const existing = await CartServices.findCartByProductId(productId, userId);

    if (existing?.length > 0) {
      return MessageError.handle(res, 400, "Product already in cart");
    }

    await CartServices.addToCart(newAdd);

    const cart = await CartServices.getCartByProductId(productId);
    const result = formateCartProduct(cart)?.[0];

    return SuccessHandler.handle(res, 201, "Add To Cart Successful!", result);
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const updateCart = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const userId = await UserServices.getUserByToken(req);
    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    const { quantity } = updateCartSchema.parse(req.body);

    const updateCart = await CartServices.updateCart(id, userId, quantity);

    const cart = await CartServices.getCartByProductId(updateCart.id);
    const result = formateCartProduct(cart)?.[0];

    return SuccessHandler.handle(
      res,
      200,
      "Quantity Update Successful",
      result
    );
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

export const deleteCart = async (req: Request, res: Response) => {
  try {
    const id = getIdFromParams(req);
    const userId = await UserServices.getUserByToken(req);
    if (!userId) return MessageError.handle(res, 401, "Unauthorized");

    await CartServices.deleteCart(id, userId);

    return SuccessHandler.handle(res, 200, "Delete Address Successful");
  } catch (error) {
    ErrorHandler.handle(error, res);
  }
};

const formateCartProduct = (items: CartItem[]) => {
  const result =
    items?.map((item) => ({
      ...item,
      product: {
        ...item.product,
        brand: item.product.brand.brandName,
        category: item.product.category.categoryName,
        images: item.product.images.map((img) => img.imageUrl),
        video: item.product.video?.videoUrl || null,
      },
    })) || [];

  return result;
};
