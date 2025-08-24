import {
  FacebookIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
} from "@/components/common/icons";
import { Link } from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
import toast from "react-hot-toast";

interface Props {
  url: string;
  text: string;
}

export const Social = ({ url, text }: Props) => {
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
      icon: <Link className="w-full h-full" />,
      action: handleCopyLink,
    },
  ];
  return (
    <div className="flex items-center gap-4">
      {shareLinks.map((link, index) => (
        <div className="size-6 sm:size-7" key={index}>
          {link.action ? (
            <div
              onClick={link.action}
              className="flex items-center cursor-pointer justify-center size-8 p-1">
              {link.icon}
            </div>
          ) : (
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={link.action}
              className="w-full h-full">
              {link.icon}
            </a>
          )}
        </div>
      ))}
    </div>
  );
};
