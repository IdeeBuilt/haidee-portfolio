import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://haidee-manabat.dev"),
  title: {
    default: "Haidee Manabat — Web Developer & Automation Specialist",
    template: "%s · Haidee Manabat",
  },
  description:
    "I build websites that work and automations that save you hours — shipped to production, not just mockups. Web development & AI automation for businesses worldwide.",
  keywords: [
    "web developer",
    "automation specialist",
    "AI automation",
    "Next.js developer",
    "n8n",
    "Claude API",
    "freelance web developer",
    "Iloilo",
    "Philippines",
  ],
  authors: [{ name: "Haidee Manabat" }],
  creator: "Haidee Manabat",
  openGraph: {
    type: "website",
    title: "Haidee Manabat — Web Developer & Automation Specialist",
    description:
      "Websites that work and automations that save you hours — shipped to production, not just mockups.",
    siteName: "Haidee Manabat",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haidee Manabat — Web Developer & Automation Specialist",
    description:
      "Websites that work and automations that save you hours — shipped to production, not just mockups.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-background font-sans text-foreground">{children}</body>
    </html>
  );
}
