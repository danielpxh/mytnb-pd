import Link from "next/link";
import type { ReactNode } from "react";

export const LEGAL_UPDATED = "18 December 2026";

const legalLinks = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookies" },
];

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <header className="space-y-2">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center text-sm font-medium text-brand-700 hover:text-brand-800"
        >
          ← Back to dashboard
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">Last updated {LEGAL_UPDATED}</p>
        <p className="text-base leading-relaxed text-slate-700">{intro}</p>
      </header>

      <article className="space-y-6 text-base leading-relaxed text-slate-700 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-slate-900 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </article>

      <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        This page is a plain-language summary for an unofficial, personal
        project. It is not legal advice. Have a Malaysian lawyer review it
        before the app is offered to anyone other than yourself.
      </p>

      <nav
        aria-label="Legal pages"
        className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-slate-200 pt-6 text-sm"
      >
        {legalLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-10 items-center font-medium text-slate-500 hover:text-slate-900 hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
