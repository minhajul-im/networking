import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { EditPostPage } from "@/modules/admin/post/edit";

export const metadata: Metadata = {
  title: "Edit Post",
  description: "this is all posts page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <EditPostPage />
    </AdminDashboardLayout>
  );
}
