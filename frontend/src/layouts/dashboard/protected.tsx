"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getLocalStorage } from "@/helper/helper";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();

  const token = getLocalStorage("admin_token");

  useEffect(() => {
    if (!token) {
      router.push("/admin/signin");
    }
  }, [token, router]);
  return <>{children}</>;
};
