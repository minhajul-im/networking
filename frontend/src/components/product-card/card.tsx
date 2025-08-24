import { ProductImage } from "./image";
import { ProductPrice } from "./price";
import { CartButton } from "./button";
import { ProductType } from "@/types/product.type";
import Link from "next/link";
import { slugify } from "@/helper/helper";
import { useTranslations } from "next-intl";
import { ShareButton } from "../common/share-button";

export const ProductCard = ({ product }: { product: ProductType }) => {
  const t = useTranslations("Product");

  const img = product?.images?.length > 0 ? product.images[0] : "";

  const path = `/products/${product.id}/${slugify(product.title)}`;
  const url = `${window.location.origin}${path}`;

  return (
    <div className="group relative bg-gradient-to-br from-slate-50 to-white border border-slate-200/60 rounded-lg mx-4 md:mx-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <ProductImage
        src={img}
        url={path}
        badge={product.isDelivery ? t("free_shipping") : ""}>
        <ShareButton url={url} text={slugify(product.title)} />
      </ProductImage>

      <div className="space-y-2 p-4 sm:p-6 sm:space-y-4">
        <Link href={path}>
          <h3 className="text-lg sm:text-xl font-bold leading-tight line-clamp-1">
            {product.title}
          </h3>
        </Link>

        <ProductPrice type="CARD" product={product} />
        <CartButton product={product} />
      </div>

      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
};
