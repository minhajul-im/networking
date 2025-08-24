"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserType } from "@/types/user.type";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  user: UserType;
  isPending: boolean;
  onSubmitFn: () => void;
}

export const UserProfileDropdown = ({
  children,
  user,
  isPending,
  onSubmitFn,
}: Props) => {
  const t = useTranslations("Header");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col pl-2.5 space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.contact}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="pl-4">Profile</DropdownMenuItem>
        <DropdownMenuItem className="pl-4">Dashboard</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onSubmitFn}
          disabled={isPending}
          className="text-red-600 focus:text-red-600 focus:bg-red-50 flex items-center gap-3 pl-4">
          <LogOut className="w-4 h-4 text-red-600" />
          {t("auth.signout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
