import React from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { CartItem } from "@/types/cart.type";
import { Separator } from "@/components/ui/separator";
import { SampleCartType } from "@/types/sample.type";
import { Badge } from "@/components/ui/badge";
import { useSelector } from "react-redux";
import { RootStateType } from "@/redux/store";
import { calculateItemTotal } from "@/helper/helper";

export const ListItem = () => {
  const t = useTranslations("Header");

  const cartItems = useSelector((state: RootStateType) => state.cart.items);
  const sampleItems = useSelector((state: RootStateType) => state.sample.items);

  return (
    <div className="flex flex-col">
      {cartItems?.map((item) => (
        <Item item={item} key={item.id}>
          <div className="font-medium">৳ {calculateItemTotal(item)}</div>
        </Item>
      ))}
      {sampleItems?.map((item) => (
        <Item item={item} key={item.id}>
          {item?.price > 0 ? (
            <span className="font-medium">৳ {item.price}</span>
          ) : (
            <Badge className="bg-red-100 text-red-600">
              {t("cart.free_sample")}
            </Badge>
          )}
        </Item>
      ))}
    </div>
  );
};

interface ItemType {
  item: CartItem | SampleCartType;
  children: React.ReactNode;
}

const Item = ({ item, children }: ItemType) => {
  const t = useTranslations("Header");
  return (
    <React.Fragment key={item.id}>
      <div className="flex items-center gap-3 my-2">
        <div className="relative size-12 rounded-lg">
          <Image
            fill
            src={item.image || "/placeholder.svg"}
            alt={item.title}
            className="rounded-lg w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 font-medium">
          <div className="text-sm line-clamp-1">{item.title}</div>
          <p className="text-xs">
            {t("cart.quantity")} : {item.quantity}
          </p>
        </div>
        {children}
      </div>
      <Separator />
    </React.Fragment>
  );
};
