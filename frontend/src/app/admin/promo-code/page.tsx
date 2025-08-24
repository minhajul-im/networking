import React from "react";
import type { Metadata } from "next";

import { AdminDashboardLayout } from "@/layouts/dashboard";
import { PromoCodePage } from "@/modules/admin/promo-code";

export const metadata: Metadata = {
  title: "Promo Code",
  description: "this is all promo code page",
};

export default function Page() {
  return (
    <AdminDashboardLayout>
      <PromoCodePage />
    </AdminDashboardLayout>
  );
}
