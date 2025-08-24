"use client";

import * as React from "react";
import {
  BaggageClaim,
  Home,
  LayoutDashboard,
  Store,
  Users,
  Settings,
  Blocks,
  Shapes,
  Gift,
  TestTubeDiagonal,
  FileCog,
  CircleQuestionMark,
  NotebookPen,
  NotepadText,
} from "lucide-react";

import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar";

type SidebarType = React.ComponentProps<typeof Sidebar>;

const navMain = [
  {
    title: "Dashboard",
    url: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Products",
    url: "/admin/products",
    icon: Store,
  },
  {
    title: "Product Configuration",
    url: "/admin/product-config",
    icon: FileCog,
  },
  {
    title: "Samples",
    url: "/admin/samples",
    icon: TestTubeDiagonal,
  },
  {
    title: "Category",
    url: "/admin/category",
    icon: Blocks,
  },
  {
    title: "Brand",
    url: "/admin/brand",
    icon: Shapes,
  },
  {
    title: "Blog Post",
    url: "/admin/posts",
    icon: NotebookPen,
  },
  {
    title: "Contents",
    url: "/admin/content",
    icon: NotepadText,
  },
  {
    title: "Orders",
    url: "/admin/orders",
    icon: BaggageClaim,
  },
  {
    title: "FAQs",
    url: "/admin/faqs",
    icon: CircleQuestionMark,
  },
  {
    title: "Customers",
    url: "/admin/customers",
    icon: Users,
  },
  {
    title: "Distributors",
    url: "/admin/distributors",
    icon: Users,
  },
  {
    title: "Promo Code",
    url: "/admin/promo-code",
    icon: Gift,
  },
  {
    title: "Settings",
    url: "/admin/settings",
    icon: Settings,
  },
];

export const DashboardSidebar = ({ ...props }: SidebarType) => {
  const pathname = usePathname();
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <Link href="/">
          <Home />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {navMain.map((item) => (
              <Collapsible
                key={item.title}
                asChild
                className="group/collapsible">
                <SidebarMenuItem
                  className={cn(
                    pathname === item.url
                      ? "text-primary bg-secondary rounded-md"
                      : ""
                  )}>
                  <CollapsibleTrigger asChild>
                    <Link href={item.url}>
                      <SidebarMenuButton
                        size="lg"
                        className={cn(
                          pathname === item.url
                            ? "bg-primary text-white hover:bg-primary/80 hover:text-white"
                            : "",
                          "cursor-pointer"
                        )}
                        tooltip={item.title}>
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </Link>
                  </CollapsibleTrigger>
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
