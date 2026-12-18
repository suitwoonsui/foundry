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

const SITE_DESCRIPTION =
  "Seven pillars, earned paths, and transparent project funding on Sui. Your commitments here matter as much as what you fund.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:8002"),
  title: {
    default: PRODUCT_FULL_NAME,
    template: `%s · ${PRODUCT_FULL_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: PRODUCT_FULL_NAME,
    title: PRODUCT_FULL_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: PRODUCT_FULL_NAME,
    description: SITE_DESCRIPTION,
  },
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
