import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { BrandPage } from "@/modules/admin/brand";

export const metadata: Metadata = {
  title: "All Brand",
  description: "this is all brand page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <BrandPage />
    </AdminDashboardLayout>
  );
}
