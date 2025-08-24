import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";
import { ProductType } from "@/types/product.type";
import { CartItem } from "@/types/cart.type";

interface Props {
  product: ProductType | CartItem;
  type: "CARD" | "INFO" | "CART";
}

export const ProductPrice = ({ product, type = "CARD" }: Props) => {
  const variants = {
    CART: {
      priceSize: "font-semibold text-sm md:text-base",
      originalPriceSize: "text-xs sm:text-sm",
      badgeSize: "text-xs py-[1px] md:py-[2px]",
    },
    CARD: {
      priceSize: "font-bold text-xl sm:text-2xl",
      originalPriceSize: "text-sm sm:text-lg",
      badgeSize: "text-xs",
    },
    INFO: {
      priceSize: "font-bold text-2xl sm:text-3xl md:text-4xl",
      originalPriceSize: "text-base sm:text-xl md:text-2xl",
      badgeSize: "text-sm",
    },
  };

  const currentVariant = variants[type];
  const hasDiscount =
    product.discountPrice !== null && product.discountPrice !== undefined;

  const percentOff =
    hasDiscount &&
    Math.round(((product.price - product.discountPrice) / product.price) * 100);

  return (
    <div className="flex items-end gap-1 sm:gap-2">
      <span className={cn(currentVariant.priceSize)}>
        ৳{hasDiscount ? product.discountPrice : product.price}
      </span>

      {hasDiscount && (
        <>
          <span
            className={cn(
              "text-slate-400 line-through",
              currentVariant.originalPriceSize
            )}>
            ৳{product.price}
          </span>
          <Badge
            className={cn(
              "bg-red-100 text-red-700 hover:bg-red-100",
              currentVariant.badgeSize
            )}>
            {percentOff}% OFF
          </Badge>
        </>
      )}
    </div>
  );
};
