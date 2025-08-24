import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { PromoCodeAddPage } from "@/modules/admin/promo-code/add";

export const metadata: Metadata = {
  title: "Create Promo Code",
  description: "this is create promo code page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <PromoCodeAddPage />
    </AdminDashboardLayout>
  );
}
