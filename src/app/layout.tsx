import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"]
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"]
});

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Fetchly";

export const metadata: Metadata = {
  title: `${siteName} — Compare prices before you buy`,
  description:
    "Discover products across Amazon, Walmart, Target, eBay and more, and compare prices in one place before checking out."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} font-body`}>
        <Navbar siteName={siteName} />
        <main className="min-h-[70vh]">{children}</main>
        <Footer siteName={siteName} />
      </body>
    </html>
  );
}
