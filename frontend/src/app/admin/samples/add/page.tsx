import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { AddSamplePage } from "@/modules/admin/sample/add";

export const metadata: Metadata = {
  title: "Add new sample",
  description: "this is add page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <AddSamplePage />
    </AdminDashboardLayout>
  );
}
