"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAdminSignOut } from "@/controllers/admin-auth.controller";
import { useGetAdminProfile } from "@/controllers/admin-profile.controller";
import { LayoutDashboard, LogOut, User } from "lucide-react";
import Link from "next/link";

export const AdminProfileDropdown = () => {
  const { onSubmitFn, isPending } = useAdminSignOut();
  const { data, isLoading } = useGetAdminProfile();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer border border-green-500">
          <AvatarImage src="" alt="Admin" />
          <AvatarFallback>{data?.data?.name?.charAt(0)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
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
        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          <Link href="/admin/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <LayoutDashboard className="mr-2 h-4 w-4" />
          <Link href="/admin/dashboard">Dashboard</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={onSubmitFn}
          disabled={isPending}
          className="text-red-600 focus:text-red-600 focus:bg-red-50">
          <LogOut className="w-4 h-4 text-red-600" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
