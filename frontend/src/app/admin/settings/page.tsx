import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { SettingsPage } from "@/modules/admin/settings";

export const metadata: Metadata = {
  title: "Site Settings",
  description: "this is settings page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <SettingsPage />
    </AdminDashboardLayout>
  );
}
