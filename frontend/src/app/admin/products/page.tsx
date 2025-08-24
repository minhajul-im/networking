import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { AdminProductsPage } from "@/modules/admin/product";

export const metadata: Metadata = {
  title: "All Products",
  description: "this is all products page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <AdminProductsPage />
    </AdminDashboardLayout>
  );
}
