import type { Metadata } from "next";
import { Geist, Host_Grotesk } from "next/font/google";
import { DemoSwitcher } from "@/components/demo-switcher";
import { SiteChatbot } from "@/components/site-chatbot";
import { PageMotion } from "@/components/page-motion";
import { BRAND } from "@/lib/aldergate-data";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const host = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name}: accounting and tax (concept demo)`,
  description: BRAND.description,
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${host.variable}`}
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
        <PageMotion />
        <DemoSwitcher />
        <SiteChatbot />
      </body>
    </html>
  );
}
