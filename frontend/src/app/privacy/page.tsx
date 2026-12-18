import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | MyTNB-PD",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This explains what personal data MyTNB-PD handles, why, and what your rights are. It is written with the Malaysian Personal Data Protection Act 2010 (PDPA) in mind. For how TNB itself handles personal data, read TNB's Personal Data Protection Policy."
    >
      <section className="space-y-2">
        <h2>1. Data we handle</h2>
        <ul>
          <li><strong>Sign-in details:</strong> your myTNB email and password, sent to the MyTNB-PD backend to sign in to myTNB.</li>
          <li><strong>Account data:</strong> account numbers, owner name, meter type, and any nickname you set.</li>
          <li><strong>Usage and billing data:</strong> daily kWh readings, monthly bills, bill numbers, amounts, due dates and payment status fetched from myTNB.</li>
          <li><strong>Notifications:</strong> notices are computed in your browser from the data above; they are not sent to third parties.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2>2. Why we use it</h2>
        <p>
          Only to show your electricity usage, bills and account status, to
          keep your data up to date when you sync, and to keep the session
          secure. We do not sell your data, use it for advertising, or share it
          with third parties beyond the myTNB service you connect to.
        </p>
      </section>
      <section className="space-y-2">
        <h2>3. Passwords</h2>
        <p>
          The app does not save your password to disk. It is kept in server
          memory only until your chosen sign-out time (up to 24 hours), and is
          cleared when you sign out or when the backend restarts.
        </p>
      </section>
      <section className="space-y-2">
        <h2>4. Storage and security</h2>
        <p>
          Account, usage and bill records are stored in the MyTNB-PD database.
          Traffic should run over HTTPS. Session tokens are kept in an
          HttpOnly, Secure cookie that the page scripts cannot read.
        </p>
      </section>
      <section className="space-y-2">
        <h2>5. How long we keep data</h2>
        <p>
          Session data lasts only until sign-out or expiry. Usage and bill
          records are kept so that history can be shown; you can ask for them
          to be removed.
        </p>
      </section>
      <section className="space-y-2">
        <h2>6. Your rights under the PDPA</h2>
        <ul>
          <li>Ask what personal data is held about you and request access to it.</li>
          <li>Ask for correction of inaccurate data.</li>
          <li>Withdraw consent and ask for your data to be deleted, subject to legal limits.</li>
        </ul>
        <p>To exercise these rights, contact the operator of this MyTNB-PD deployment.</p>
      </section>
    </LegalPage>
  );
}
