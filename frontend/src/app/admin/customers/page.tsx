import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { CustomerPage } from "@/modules/admin/customer";

export const metadata: Metadata = {
  title: "All Customer",
  description: "this is all Customer page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <CustomerPage />
    </AdminDashboardLayout>
  );
}
