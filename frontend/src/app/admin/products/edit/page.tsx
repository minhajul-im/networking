import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { EditProductPage } from "@/modules/admin/product/edit";

export const metadata: Metadata = {
  title: "Update the Product",
  description: "this is Update page",
};

export default function RootEditPage() {
  return (
    <AdminDashboardLayout>
      <EditProductPage />
    </AdminDashboardLayout>
  );
}
