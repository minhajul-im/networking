import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { AddPostPage } from "@/modules/admin/post/add";

export const metadata: Metadata = {
  title: "Create Post",
  description: "this is all posts page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <AddPostPage />
    </AdminDashboardLayout>
  );
}
