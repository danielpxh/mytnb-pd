import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookies | MyTNB-PD",
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Notice"
      intro="MyTNB-PD uses a small number of cookies and browser storage items. None of them are used for advertising or tracking across other websites."
    >
      <section className="space-y-3">
        <h2>Cookies we set</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Purpose</th>
                <th className="px-4 py-3 font-medium">Lifetime</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-3 font-mono text-xs">mytnb_pd_session</td>
                <td className="px-4 py-3">Keeps you signed in. Strictly necessary; HttpOnly, Secure, SameSite=Lax.</td>
                <td className="px-4 py-3">1–24 hours, or until you sign out</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="space-y-3">
        <h2>Browser storage we use</h2>
        <ul>
          <li><strong>Theme preference</strong> (light or dark) so the app opens the way you left it.</li>
          <li><strong>Saved email</strong>, only if you tick “Remember email on this device”.</li>
          <li><strong>Cookie notice acknowledgement</strong>, so this notice is not shown every visit.</li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2>What we do not use</h2>
        <p>
          No advertising cookies, no third-party analytics cookies and no
          cross-site tracking. You can clear cookies and storage in your browser
          at any time; signing out removes the session cookie.
        </p>
      </section>
    </LegalPage>
  );
}
