import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const isProduction = process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  title: "Thailand Arrival Readiness Assistant",
  description: "Guide-first planner for payments, connectivity, and airport fallback in Thailand.",
  metadataBase: new URL(siteUrl),
  robots: isProduction
    ? {
        index: true,
        follow: true,
      }
    : {
        index: false,
        follow: false,
      },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
