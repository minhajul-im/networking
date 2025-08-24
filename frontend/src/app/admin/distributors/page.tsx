import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { DistributorPage } from "@/modules/admin/distributor";

export const metadata: Metadata = {
  title: "Distributor Page",
  description: "this is settings page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <DistributorPage />
    </AdminDashboardLayout>
  );
}
