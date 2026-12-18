"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { AuthGate } from "@/components/auth/AuthGate";
import { Sidebar } from "@/components/dashboard/Sidebar";

// These pages are readable without signing in: the legal pages and the
// contact form are linked from the sign-in screen.
const PUBLIC_PATHS = ["/terms", "/privacy", "/cookies", "/contact"];

export function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  if (PUBLIC_PATHS.includes(pathname)) {
    return <main className="min-h-screen bg-slate-50">{children}</main>;
  }

  return (
    <AuthGate>
      <div className="flex h-full flex-col xl:flex-row">
        <Sidebar />
        <main className="min-w-0 flex-1 overflow-y-auto pb-24 sm:pb-0">
          {children}
        </main>
      </div>
    </AuthGate>
  );
}
