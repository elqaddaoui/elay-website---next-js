import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Cursor from "@/components/ui/Cursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Elay Digital — Premium Creative & Technology Studio",
  description:
    "Elay is a future-facing digital studio crafting brands, websites, motion, and interiors that move markets. Branding · Web · Motion · Social · Interior.",
  keywords: ["digital agency", "branding", "web design", "motion design", "Morocco agency", "Elay"],
  metadataBase: new URL("https://elaydigital.com"),
  openGraph: {
    title: "Elay Digital — Premium Creative & Technology Studio",
    description: "Awwwards-level digital craftsmanship. Brands, sites, motion, and spaces engineered to win.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A1418",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="relative overflow-x-hidden">
        <SmoothScroll />
        <Cursor />
        <ScrollProgress />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
