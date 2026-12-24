import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContact } from "@/components/ui/FloatingContact";
import { SITE_INFO } from "@/data/site";

const anekBangla = Anek_Bangla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anek-bangla",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_INFO.companyName} | UAE & Dubai`,
    template: `%s | ${SITE_INFO.companyName}`,
  },
  description:
    "Expert LPG gas pipeline installation, central gas systems, storage tanks, gas cookers, built-in hobs, ovens, commercial kitchen gas systems, and fire alarm & firefighting services across Dubai and the UAE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={anekBangla.variable}>
      <body className="min-h-screen flex flex-col bg-[var(--color-bg-page)] text-[var(--color-text)] antialiased">
        <TopBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
