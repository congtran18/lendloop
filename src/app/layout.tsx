import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "@/components/Providers";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://lendloop-tau.vercel.app",
  ),
  title: "LendLoop — Borrow what you need. Lend what you don’t.",
  description:
    "A neighborhood tool-lending board with role-based access control and automated reminders.",
  openGraph: {
    title: "LendLoop — Neighborhood Tool-Lending Board",
    description:
      "Borrow what you need. Lend what you don’t. Built with Next.js, Convex, Clerk, and HMAC-signed n8n webhooks.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "LendLoop — Neighborhood Tool-Lending Board",
    description:
      "A neighborhood tool-lending board with role-based access control and automated reminders.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
