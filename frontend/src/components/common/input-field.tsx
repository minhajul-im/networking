"use client";

import React, { type InputHTMLAttributes, useState } from "react";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Eye, EyeOff } from "lucide-react";

type InputProps = {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  className?: string;
  value?: string | number | readonly string[] | undefined;
  type?: React.HTMLInputTypeAttribute;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  children?: React.ReactNode | null;
};

const InputField = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      name,
      placeholder,
      error = "",
      type = "text",
      value = undefined,
      onChange = () => {},
      required = false,
      children = null,
      className = "",
      ...rest
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputName =
      name || (rest as InputHTMLAttributes<HTMLInputElement>).name || "";

    const isPasswordField = type === "password";
    const inputType = isPasswordField && showPassword ? "text" : type;

    return (
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <Label htmlFor={inputName}>
            {label}
            {required && <span className="text-red-500 -ml-0.5">*</span>}
          </Label>
          {children && children}
        </div>

        <div className="relative">
          <Input
            ref={ref}
            type={inputType}
            value={value}
            onChange={onChange}
            id={inputName}
            name={inputName}
            required={required}
            placeholder={placeholder}
            className={cn(
              "w-full focus:outline-none focus:ring-[1px] focus:ring-primary transition",
              className,
              error ? "border-red-500 focus:ring-[1px] focus:ring-red-500" : "",
              isPasswordField && "pr-10"
            )}
            {...rest}
          />
          {isPasswordField && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-muted-foreground" />
              ) : (
                <Eye className="h-4 w-4 text-muted-foreground" />
              )}
              <span className="sr-only">
                {showPassword ? "Hide password" : "Show password"}
              </span>
            </Button>
          )}
        </div>
        {error && <span className="text-red-500 text-xs -mt-1">{error}</span>}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export { InputField };
