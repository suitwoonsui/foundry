import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { PRODUCT_FULL_NAME } from "@/lib/brand";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: PRODUCT_FULL_NAME,
    template: `%s · ${PRODUCT_FULL_NAME}`,
  },
  description:
    "Seven pillars, earned paths, and transparent project funding on Sui. Your commitments here matter as much as what you fund.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${instrumentSerif.variable} antialiased`}>{children}</body>
    </html>
  );
}
