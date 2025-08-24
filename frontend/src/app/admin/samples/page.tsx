import React from "react";
import type { Metadata } from "next";

import { AdminSamplePage } from "@/modules/admin/sample";
import { AdminDashboardLayout } from "@/layouts/dashboard";

export const metadata: Metadata = {
  title: "All Sample",
  description: "this is all sample page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <AdminSamplePage />
    </AdminDashboardLayout>
  );
}
