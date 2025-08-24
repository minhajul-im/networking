"use client";

import React from "react";
import { Toaster } from "react-hot-toast";
import { ReduxProvider } from "./redux";
import { QueryProvider } from "./query-client";

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ReduxProvider>
      <QueryProvider>
        <Toaster />
        {children}
      </QueryProvider>
    </ReduxProvider>
  );
};
