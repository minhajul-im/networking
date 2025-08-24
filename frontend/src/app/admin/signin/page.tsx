import React from "react";
import type { Metadata } from "next";

import { AdminSigninPage } from "@/modules/admin/signin";

export const metadata: Metadata = {
  title: "Admin Signin",
  description: "this is admin signin ",
};

export default function Page() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <section className="w-full max-w-sm md:max-w-3xl">
        <AdminSigninPage />
      </section>
    </main>
  );
}
