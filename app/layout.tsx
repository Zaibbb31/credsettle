import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import "./globals.css";

// Drawn by Ek Type in Mumbai as part of a family for ten Indian scripts.
const anek = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-anek",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CredSettle | Modern Financial & Debt Resolution",
  description: "Lift the weight of unsettled debt with intelligent, direct-to-creditor resolution.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${anek.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-navy selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
