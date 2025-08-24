import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy";

interface CopyButtonProps {
  id: string;
  successText?: string;
  withText?: boolean;
  className?: string;
}

export const CopyButton = ({
  id,
  successText,
  withText = false,
  className = "",
}: CopyButtonProps) => {
  const { copiedIds, copyToClipboard } = useCopyToClipboard(successText);

  return (
    <div
      role="button"
      onClick={() => copyToClipboard(id)}
      className={cn(
        withText
          ? withText && buttonVariants({ variant: "outline", size: "sm" })
          : buttonVariants({ variant: "ghost", size: "icon" }),
        copiedIds[id]
          ? withText
            ? "bg-green-50 border-green-200 text-success"
            : "text-success"
          : "",
        className
      )}>
      {copiedIds[id] ? (
        <Check className="h-4 w-4 mr-1" />
      ) : (
        <Copy className="h-4 w-4 mr-1" />
      )}
      {withText ? (copiedIds[id] ? "Copied" : "Copy") : null}
    </div>
  );
};
