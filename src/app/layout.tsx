import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HELIX — The Agent Ecosystem",
  description:
    "An interconnected intelligence of autonomous AI agents. Not software. A living system.",
  keywords: ["AI", "agents", "ecosystem", "intelligence", "autonomous"],
  openGraph: {
    title: "HELIX — The Agent Ecosystem",
    description:
      "An interconnected intelligence of autonomous AI agents. Not software. A living system.",
    type: "website",
    siteName: "HELIX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-text-primary antialiased dark:bg-void-900">
        <GrainOverlay />
        <Nav />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
