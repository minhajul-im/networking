import * as React from "react";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";

type TextareaFieldProps = {
  label: string;
  name?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  className?: string;
} & React.ComponentProps<"textarea">;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaFieldProps>(
  (
    { label, name, error, placeholder, required = false, className, ...props },
    ref
  ) => {
    const textareaName = name || props.id || "";

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <Label htmlFor={textareaName}>
            {label}
            {required && <span className="text-red-500 -ml-0.5">*</span>}
          </Label>
        )}

        <div className="relative">
          <textarea
            ref={ref}
            id={textareaName}
            name={textareaName}
            required={required}
            placeholder={placeholder}
            className={cn(
              "placeholder:text-muted-foreground aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none border border-input disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus:outline-none focus:ring-[1px] focus:ring-primary",
              error ? "border-red-500 focus:ring-red-500" : "",
              className
            )}
            {...props}
          />
        </div>

        {error && <span className="text-red-500 text-xs -mt-1">{error}</span>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
