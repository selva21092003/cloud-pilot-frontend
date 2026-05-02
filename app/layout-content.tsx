"use client";

import Header from "@/components/header";
import { ReactNode } from "react";

export function LayoutContent({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="pt-18">{children}</main>
    </>
  );
}
