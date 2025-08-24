import { Trash2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import { useTranslations } from "next-intl";

interface CartItemProps {
  id: number;
  title: string;
  image: string;
  quantity: number;
  children: React.ReactNode;
  onDelete: (id: number) => void;
  isLoading: boolean;
  href: string;
}

export const CartItemNew = ({
  id,
  title,
  image,
  quantity,
  children,
  onDelete,
  isLoading,
  href,
}: CartItemProps) => {
  const t = useTranslations("Header");
  return (
    <div className="flex items-center justify-between w-full border-b mb-2">
      <Link href={href}>
        <div className="flex gap-2">
          <div className="relative size-14 md:size-16 rounded-lg">
            <Image
              fill
              src={image || "/placeholder.svg"}
              alt={title}
              className="rounded-lg w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm md:text-base font-medium line-clamp-1 mb-1">
              {title}
            </p>
            {children}
            <p className="text-xs font-medium text-slate-400 mt-1">
              {t("cart.quantity")} : {quantity}
            </p>
          </div>
        </div>
      </Link>
      <div className="size-10">
        <Button
          disabled={isLoading}
          isLoading={isLoading}
          size="icon"
          onClick={() => onDelete(id)}
          variant="ghost">
          <Trash2 className="text-destructive" />
        </Button>
      </div>
    </div>
  );
};
