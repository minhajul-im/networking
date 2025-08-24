import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { FaqsPage } from "@/modules/admin/faqs";

export const metadata: Metadata = {
  title: "All FAQs",
  description: "this is all faqs page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <FaqsPage />
    </AdminDashboardLayout>
  );
}
