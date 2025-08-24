import React, { useEffect, useState } from "react";

interface SwitchboxWrapperProps {
  label?: string;
  checked?: boolean;
  className?: string;
  isDisabled?: boolean;
  size?: "sm" | "md" | "lg";
  onSwitch?: (checked: boolean) => void;
}

export const SwitchboxWrapper = ({
  label,
  onSwitch,
  size = "md",
  className = "",
  checked = false,
  isDisabled = false,
}: SwitchboxWrapperProps) => {
  const [isChecked, setIsChecked] = useState<boolean>(checked);

  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);

  const handleToggle = () => {
    if (isDisabled) return;
    const newValue = !isChecked;
    setIsChecked(newValue);
    onSwitch?.(newValue);
  };

  const sizes: Record<"sm" | "md" | "lg", string> = {
    sm: "w-[28px] h-4 after:w-3 after:h-3 after:left-[2px] after:right-auto",
    md: "w-9 h-5 after:w-3.5 after:h-3.5 after:left-[4px] after:right-auto",
    lg: "w-11 h-6 after:w-5 after:h-5 after:left-[2px] after:right-auto",
  };

  return (
    <label
      className={`inline-flex items-center gap-3 ${
        isDisabled ? "cursor-not-allowed" : "cursor-pointer"
      } ${className}`}>
      <input
        type="checkbox"
        disabled={isDisabled}
        className="sr-only peer"
        checked={isChecked}
        onChange={handleToggle}
      />
      <div
        className={`relative shadow bg-gray-200 rounded-full peer-checked:bg-primary
        peer-focus:outline-none peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full
        after:content-[''] after:absolute after:top-1/2 after:left-[2px] after:-translate-y-1/2
        after:bg-white after:rounded-full after:transition-all after:border after:border-gray-300
        ${sizes[size]}`}></div>
      {label && (
        <span className="text-xs font-medium text-gray-600">{label}</span>
      )}
    </label>
  );
};
