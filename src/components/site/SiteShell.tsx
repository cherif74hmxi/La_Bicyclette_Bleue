"use client";

import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--cream-soft)]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
