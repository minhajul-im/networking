import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { DashboardPage } from "@/modules/admin/dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "this is Dashboard Page",
};

export default function page() {
  return (
    <AdminDashboardLayout>
      <DashboardPage />
    </AdminDashboardLayout>
  );
}
