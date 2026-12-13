import { PageLoader } from "@/components/PageLoader";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Maimoon Enterprise CRM",
  description:
    "WhatsApp-centric B2B CRM for Maimoon Enterprise corporate gifts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className="min-h-screen bg-background text-foreground font-sans antialiased"
        suppressHydrationWarning
      >
        <PageLoader>{children}</PageLoader>
      </body>
    </html>
  );
}
