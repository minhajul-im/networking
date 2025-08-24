import Image from "next/image";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import Link from "next/link";

type ImageProps = {
  url: string;
  src: string;
  className?: string;
  badge?: string;
  badgeType?: "green" | "red";
  children?: React.ReactNode;
};

interface TypeColor {
  red: string;
  green: string;
}

export const ProductImage = ({
  url,
  src,
  className,
  badge = "",
  badgeType = "green",
  children,
}: ImageProps) => {
  const colors: TypeColor = {
    red: "bg-red-600 text-white",
    green: "bg-emerald-500 hover:bg-emerald-500 text-white",
  };

  return (
    <div className="relative flex w-full aspect-[16/15] items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 rounded-t-lg rounded-b-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-100/20 to-teal-100/20 rounded-lg" />
      <Link href={url}>
        <Image
          src={src || "/placeholder.svg"}
          alt="Premium Cigarette Filter"
          fill
          className={cn(
            "relative w-full h-full z-10 object-cover filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300 rounded-t-lg rounded-b-0",
            className
          )}
        />
      </Link>
      {children}
      {badge && (
        <Badge
          className={cn(
            "absolute top-2 right-2 sm:top-3 sm:right-3 border-0 text-xs font-medium z-20",
            colors[badgeType]
          )}>
          {badge}
        </Badge>
      )}
    </div>
  );
};
