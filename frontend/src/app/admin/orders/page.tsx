import React from "react";
import type { Metadata } from "next";

import { OrderPage } from "@/modules/admin/order";
import { AdminDashboardLayout } from "@/layouts/dashboard";

export const metadata: Metadata = {
  title: "Order Page",
  description: "this is settings page",
};

export default function RootProductsPage() {
  return (
    <AdminDashboardLayout>
      <OrderPage />
    </AdminDashboardLayout>
  );
}
