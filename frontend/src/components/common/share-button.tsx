import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link as LinkIcon, Share2 } from "lucide-react";
import toast from "react-hot-toast";
import { FacebookIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "./icons";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface Props {
  url: string;
  text: string;
}

export const ShareButton = ({ url, text }: Props) => {
  const t = useTranslations("OrderSuccess");
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(t("link_copy"));
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const shareLinks = [
    {
      platform: "Facebook",
      icon: <FacebookIcon />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(text)}`,
    },
    {
      platform: "Twitter",
      icon: <XIcon />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(text)}`,
    },
    {
      platform: "WhatsApp",
      icon: <WhatsAppIcon />,
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `Check out this product: ${url} ${text}`
      )}`,
    },
    {
      platform: "LinkedIn",
      icon: <LinkedInIcon />,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        url
      )}`,
    },

    {
      platform: "Copy Link",
      icon: <LinkIcon className="w-full h-full" />,
      action: handleCopyLink,
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div
          role="button"
          onClick={(e) => e.stopPropagation()}
          className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-white/80 hover:bg-white rounded-full shadow-lg z-20 h-10 w-10 flex justify-center items-center cursor-pointer transition-colors">
          <Share2 className="w-4 h-4" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-auto flex items-center space-x-4 p-2">
        {shareLinks.map((link) => (
          <DropdownMenuItem
            key={link.platform}
            customIcon={true}
            className={cn(
              "size-8 cursor-pointer rounded-full hover:rounded-full"
            )}
            onClick={link.action ? link.action : undefined}
            asChild={!link.action}>
            {link.action ? (
              <div className="flex items-center justify-center size-8 p-1">
                {link.icon}
              </div>
            ) : (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center size-8">
                {link.icon}
              </a>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
