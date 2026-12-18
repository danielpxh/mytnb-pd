import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service & Conditions | MyTNB-PD",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service & Conditions"
      intro="These terms apply when you use MyTNB-PD, an unofficial Personalized Dashboard for myTNB. By signing in you agree to them. If you do not agree, do not use the app."
    >
      <section className="space-y-2">
        <h2>1. What MyTNB-PD is</h2>
        <p>
          MyTNB-PD reads electricity account, usage and bill information from
          your myTNB account so you can review it in one place. It is not
          operated by, endorsed by or affiliated with Tenaga Nasional Berhad
          (TNB). TNB and myTNB are trademarks of TNB.
        </p>
      </section>
      <section className="space-y-2">
        <h2>2. Your myTNB account</h2>
        <ul>
          <li>You must be the account holder, or be authorised by the holder, to view the accounts you add.</li>
          <li>You are responsible for keeping your sign-in details safe and for all activity on your session.</li>
          <li>myTNB sign-in works only from a Malaysian IP address, as set by myTNB.</li>
          <li>Your use of myTNB is also governed by TNB's own terms of use; see the terms-policy page on tnb.com.my.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2>3. Accuracy of information</h2>
        <p>
          Figures shown (bills, kWh usage, amounts, due dates, payment status)
          come from myTNB and may be delayed or incomplete. Always confirm
          amounts and payments on the official myTNB channels before you pay
          or dispute anything.
        </p>
      </section>
      <section className="space-y-2">
        <h2>4. Acceptable use</h2>
        <ul>
          <li>Do not attempt to access other people's accounts or bypass sign-in or session limits.</li>
          <li>Do not overload, scrape at scale, or interfere with myTNB or this service.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2>5. Availability and liability</h2>
        <p>
          The service is provided as is, without warranties. Features may
          change or stop at any time, and myTNB may change its systems without
          notice, which can break the app. To the extent permitted by law, the
          operators are not liable for losses arising from reliance on the
          information shown, or from service interruptions.
        </p>
      </section>
      <section className="space-y-2">
        <h2>6. Changes and governing law</h2>
        <p>
          These terms may be updated; the date above shows the latest version.
          Continued use after an update means you accept it. These terms are
          governed by the laws of Malaysia.
        </p>
      </section>
    </LegalPage>
  );
}
