"use client";

import React from "react";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LayoutDashboard } from "lucide-react";
import { AdminProfileDropdown } from "./admin-profile";
import { usePathname } from "next/navigation";

export const AdminHeader = () => {
  const pathname = usePathname();

  const cleanPath = pathname.split("/admin/")[1] || "dashboard";
  const formattedPath = cleanPath
    .split("/")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" / ");

  return (
    <header className="flex h-12 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b">
      <nav className="flex gap-2 items-center flex-1 w-full">
        <SidebarTrigger className="ml-4" />
        <Separator orientation="vertical" className="mr-2 h-4" />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:flex items-center gap-2">
              <LayoutDashboard size={16} />
              <BreadcrumbLink href="/admin/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block" />
            <BreadcrumbItem>
              <BreadcrumbPage>{formattedPath}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </nav>
      <nav className="flex items-center justify-between gap-2 px-4">
        <AdminProfileDropdown>
          <Avatar className="cursor-pointer">
            <AvatarImage src="" alt="Admin" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </AdminProfileDropdown>
      </nav>
    </header>
  );
};
