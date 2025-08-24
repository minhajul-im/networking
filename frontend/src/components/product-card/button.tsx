"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import { ProductType } from "@/types/product.type";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useAddToCart } from "@/controllers/user-cart.controller";

interface Props {
  showCounter?: boolean;
  product: ProductType;
}

export const CartButton = ({ product, showCounter = false }: Props) => {
  const t = useTranslations("Product");
  const { quantity, isLoading, onIncrement, onDecrement, onAddToCart } =
    useAddToCart(product);

  const isOutOfStock = product.quantityInStock === 0;

  return (
    <div className={cn(showCounter && "flex items-center gap-3 md:gap-6")}>
      {showCounter && (
        <div className="flex items-center gap-1 border rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            onClick={onDecrement}
            className="h-[38px] w-10 p-0"
            disabled={quantity <= 1 || isOutOfStock}>
            <Minus className="h-3 w-3" />
          </Button>

          <span className="flex items-center justify-center w-10 text-sm select-none">
            {quantity}
          </span>

          <Button
            variant="ghost"
            size="sm"
            onClick={onIncrement}
            className="h-[38px] w-10 p-0"
            disabled={
              isOutOfStock ||
              (product.quantityInStock !== undefined &&
                quantity >= product.quantityInStock)
            }>
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      )}
      <Button
        onClick={onAddToCart}
        variant="active"
        isLoading={isLoading}
        disabled={isOutOfStock || isLoading}
        className={cn("flex items-center h-8 sm:h-11")}>
        <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
        {isOutOfStock ? t("out_of_stock") : t("add_to_cart")}
      </Button>
    </div>
  );
};
