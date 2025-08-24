import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { ViewPost } from "@/modules/admin/post/view";

export const metadata: Metadata = {
  title: "View Post",
  description: "this is all posts page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <ViewPost />
    </AdminDashboardLayout>
  );
}
