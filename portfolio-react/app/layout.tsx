import type { Metadata, Viewport } from "next";
import { portfolioName, profile } from "@/lib/portfolio";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#090b11" };

export const metadata: Metadata = {
  title: {
    default: `${portfolioName} | Linux systems and self-hosting`,
    template: `%s | ${portfolioName}`,
  },
  description:
    "Projects on Arch Linux, a self-hosted homelab, and Linux systems administration.",
  authors: profile.name ? [{ name: profile.name }] : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
