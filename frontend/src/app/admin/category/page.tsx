import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { CategoryPage } from "@/modules/admin/category";

export const metadata: Metadata = {
  title: "All Category",
  description: "this is all category page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <CategoryPage />
    </AdminDashboardLayout>
  );
}
