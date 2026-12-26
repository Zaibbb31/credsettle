import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "CredSettle | Settle your loan or card dues for less",
  description:
    "Our legal team talks to your bank and helps you settle your loan or credit card dues for a lower amount. Book a free first call.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} antialiased`}>
      <body className="bg-white font-sans text-navy selection:bg-sun selection:text-navy">{children}</body>
    </html>
  );
}
