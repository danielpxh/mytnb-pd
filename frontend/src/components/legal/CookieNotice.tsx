"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const ACK_KEY = "mytnb-pd-cookie-notice-ack";

/** One-time notice that explains the cookies and storage the app uses. */
export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(window.localStorage.getItem(ACK_KEY) !== "1");
  }, []);

  if (!visible) return null;

  function acknowledge() {
    window.localStorage.setItem(ACK_KEY, "1");
    setVisible(false);
  }

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-3 z-[90] mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:inset-x-6 sm:bottom-6 sm:flex sm:items-center sm:gap-4"
    >
      <p className="text-sm leading-relaxed text-slate-700">
        We use one strictly necessary session cookie to keep you signed in,
        plus small browser storage for your theme and cookie choice. We do not
        use advertising or tracking cookies.{" "}
        <Link href="/cookies" className="font-medium text-brand-700 underline">
          Read our Cookie Notice
        </Link>
        .
      </p>
      <button
        type="button"
        onClick={acknowledge}
        className="mt-3 min-h-11 w-full shrink-0 rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:mt-0 sm:w-auto"
      >
        Got it
      </button>
    </div>
  );
}
