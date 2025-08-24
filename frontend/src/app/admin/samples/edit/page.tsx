import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { EditSamplePage } from "@/modules/admin/sample/edit";

export const metadata: Metadata = {
  title: "Update the Sample",
  description: "this is Update page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <EditSamplePage />
    </AdminDashboardLayout>
  );
}
