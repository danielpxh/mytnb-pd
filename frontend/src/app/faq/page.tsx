import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Help & FAQ | MyTNB-PD",
};

const sections: { title: string; items: { q: string; a: ReactNode }[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "Is MyTNB-PD official?",
        a: "No. It is an unofficial Personalized Dashboard for myTNB. It is not made by, endorsed by or affiliated with Tenaga Nasional Berhad.",
      },
      {
        q: "Why can't I sign in?",
        a: (
          <>
            Use the email and password you use on the myTNB website. myTNB sign-in
            only works from a Malaysian IP address, so it may fail on a VPN or from
            abroad. If you see a connection error, try again in a few minutes.
          </>
        ),
      },
      {
        q: "Does the app save my password?",
        a: "No. Your password is kept in server memory only until your chosen sign-out time (1, 6, 12 or 24 hours). Signing out or restarting the server removes it. Your browser may offer to save it in its own password manager.",
      },
      {
        q: "How do I sign out?",
        a: "Use Sign out at the bottom of the menu. This ends your session on the server and takes you back to the start page.",
      },
    ],
  },
  {
    title: "Accounts and syncing",
    items: [
      {
        q: "What does Discover do?",
        a: "Discover looks up the myTNB accounts linked to your login and adds them to the dashboard. It runs automatically when you first sign in.",
      },
      {
        q: "What does Sync do?",
        a: "Sync fetches the latest bills, usage and payment records for one account from myTNB. Use it after you pay a bill or when figures look out of date.",
      },
      {
        q: "Why is there no daily usage chart?",
        a: (
          <>
            Daily kWh readings are only available for accounts that myTNB tags as
            Smart Meter (SMR). Check the meter status in{" "}
            <Link href="/settings#accounts" className="font-medium text-brand-700 underline">
              Settings
            </Link>
            . Standard-meter accounts still show monthly bills.
          </>
        ),
      },
      {
        q: "I have more than one account. How do I switch?",
        a: "Use the account selector at the top right of Overview, Usage or Bills. Each page remembers the account you picked while you stay on it.",
      },
    ],
  },
  {
    title: "Bills and categories",
    items: [
      {
        q: "What do the payment statuses mean?",
        a: (
          <ul>
            <li><strong>Paid:</strong> myTNB has a matching payment record.</li>
            <li><strong>Unpaid:</strong> the bill is open and has not been paid yet.</li>
            <li><strong>Unbilled:</strong> the period has not been billed yet.</li>
            <li><strong>Unknown:</strong> no matching payment record was found. It does not mean unpaid.</li>
          </ul>
        ),
      },
      {
        q: "How do I find bills from one year or status?",
        a: "On the Bills page, use the status chips (All, Paid, Unpaid, Unbilled, Unknown) and the Year menu. Each chip shows how many bills it matches. Exports follow the filters you have set.",
      },
      {
        q: "Why are bills in a different order?",
        a: "Bills are sorted by calendar date, newest first by default. Click the Period heading to reverse the order.",
      },
    ],
  },
  {
    title: "Notifications",
    items: [
      {
        q: "What notices will I see?",
        a: "The bell lists overdue unpaid bills, unpaid bills due within 7 days, and your latest bill. A red number shows how many are unread.",
      },
      {
        q: "How do I get alerts outside the app?",
        a: "Open the bell and choose Turn on desktop alerts, then allow notifications in your browser. Alerts only arrive while the app is open in a browser; they are not sent by email or SMS.",
      },
      {
        q: "Can I move the notification panel?",
        a: "Yes. Drag it by its Notifications heading. It stays on screen and returns to its place when you reload the page.",
      },
    ],
  },
  {
    title: "Privacy and cookies",
    items: [
      {
        q: "What cookies does the app use?",
        a: (
          <>
            One strictly necessary session cookie keeps you signed in. The app also
            stores your theme and cookie choice in your browser. Read the{" "}
            <Link href="/cookies" className="font-medium text-brand-700 underline">
              Cookie Notice
            </Link>{" "}
            for details.
          </>
        ),
      },
      {
        q: "Where can I read the terms and privacy policy?",
        a: (
          <>
            See the{" "}
            <Link href="/terms" className="font-medium text-brand-700 underline">Terms</Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-brand-700 underline">Privacy Policy</Link>.
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-xl font-bold text-slate-900">Help &amp; FAQ</h1>
        <p className="text-sm text-slate-500">
          Answers to common questions about signing in, syncing and bills.
        </p>
      </header>

      {sections.map((section) => (
        <section key={section.title} className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            {section.title}
          </h2>
          <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {section.items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-left text-base font-medium text-slate-800 hover:bg-slate-50 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl leading-none text-slate-400 transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="px-4 pb-4 text-base leading-relaxed text-slate-700 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      ))}

      <p className="text-sm text-slate-500">
        Still stuck? This is an unofficial project, so for account problems contact
        myTNB directly.
      </p>
    </div>
  );
}
