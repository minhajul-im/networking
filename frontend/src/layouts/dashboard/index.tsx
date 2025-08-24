import React, { ReactNode } from "react";
import { AdminHeader } from "./header";
import { DashboardSidebar } from "./sidebar";
import { ProtectedRoute } from "./protected";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export const AdminDashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <ProtectedRoute>
      <SidebarProvider>
        <DashboardSidebar />
        <SidebarInset>
          <AdminHeader />
          <section className="p-4 lg:p-6 min-h-screen">{children}</section>
        </SidebarInset>
      </SidebarProvider>
    </ProtectedRoute>
  );
};
