import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { AppFrame } from "@/components/layout/AppFrame";
import { CookieNotice } from "@/components/legal/CookieNotice";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MyTNB-PD | Personalized Dashboard for myTNB",
  description:
    "An unofficial Personalized Dashboard for reviewing electricity usage and bills from your myTNB account.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-slate-50 text-slate-900`}>
        <Providers>
          <AppFrame>{children}</AppFrame>
          <CookieNotice />
        </Providers>
      </body>
    </html>
  );
}
