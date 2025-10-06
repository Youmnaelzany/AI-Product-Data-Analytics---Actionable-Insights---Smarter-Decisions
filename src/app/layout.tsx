import { Fraunces, Manrope } from "next/font/google";

import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  title: "AI Product Data Analytics – Actionable Insights & Smarter Decisions",
  description:
    "Unlock the power of product data with AI-driven analytics. Make smarter decisions, gain actionable insights, and scale your business with affordable, tailored solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${manrope.variable} mx-auto max-w-7xl antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
