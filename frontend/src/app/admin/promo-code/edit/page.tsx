import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { PromoCodeEditPage } from "@/modules/admin/promo-code/edit";

export const metadata: Metadata = {
  title: "Edit Promo Code",
  description: "this is edit promo code page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <PromoCodeEditPage />
    </AdminDashboardLayout>
  );
}
