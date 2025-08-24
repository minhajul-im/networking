import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { ContentPage } from "@/modules/admin/content";

export const metadata: Metadata = {
  title: "All Content",
  description: "this is all content page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <ContentPage />
    </AdminDashboardLayout>
  );
}
