import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { PostPage } from "@/modules/admin/post";

export const metadata: Metadata = {
  title: "All Posts",
  description: "this is all posts page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <PostPage />
    </AdminDashboardLayout>
  );
}
