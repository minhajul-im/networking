import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { ProductConfigPage } from "@/modules/admin/product-config";

export const metadata: Metadata = {
  title: "Product Configuration",
  description: "this is product configuration page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <ProductConfigPage />
    </AdminDashboardLayout>
  );
}
