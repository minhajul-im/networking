"use client";

import { useAdminProfileMutation } from "@/api/hooks/admin/use-admin-profile.mutation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAdminSignOut } from "@/controllers/admin-auth.controller";
import { getLocalStorage } from "@/helper/helper";
import { ReactNode } from "react";

export const AdminProfileDropdown = ({ children }: { children: ReactNode }) => {
  const token = getLocalStorage("admin_token");
  const { onSubmitFn, isPending } = useAdminSignOut();
  const { data, isLoading } = useAdminProfileMutation(token as string);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent className="w-48" align="end">
        <DropdownMenuLabel className="font-normal">
          {!isLoading && data?.data && (
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {data?.data?.name}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {data?.data?.email}
              </p>
            </div>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Dashboard</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onSubmitFn}
          disabled={isPending}
          className="text-red-600 focus:text-red-600 focus:bg-red-50">
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
