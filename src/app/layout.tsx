import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-void-900 text-text-primary antialiased">
        <GrainOverlay />
        <Nav />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
