import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { AdminProfilePage } from "@/modules/admin/profile";

export const metadata: Metadata = {
  title: "Admin Profile",
  description: "this is profile page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <AdminProfilePage />
    </AdminDashboardLayout>
  );
}
