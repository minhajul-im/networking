import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { AddProductPage } from "@/modules/admin/product/add";

export const metadata: Metadata = {
  title: "Upload the Product",
  description: "this is upload page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <AddProductPage />
    </AdminDashboardLayout>
  );
}
