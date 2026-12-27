import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jbMono = JetBrains_Mono({
  variable: "--font-jb-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Harsh Kumar — Digital Architect",
    template: "%s — Harsh Kumar",
  },
  description:
    "Engineering portfolio of Harsh Kumar — custom PyTorch LLMs, multilingual NMT, FinTech systems, and real-time architectures.",
  keywords: [
    "Harsh Kumar",
    "Portfolio",
    "AI/ML",
    "Distributed Systems",
    "Full-Stack Engineer",
    "PyTorch",
    "WebRTC",
  ],
  authors: [{ name: "Harsh Kumar" }],
  openGraph: {
    title: "Harsh Kumar — Digital Architect",
    description:
      "Engineering portfolio of Harsh Kumar — custom PyTorch LLMs, multilingual NMT, FinTech systems, and real-time architectures.",
    type: "website",
  },
};

import CanvasInteractivity from "./components/CanvasInteractivity";
import CustomCursor from "./components/CustomCursorNew";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jbMono.variable}`}>
      <body>
        <CustomCursor />
        <CanvasInteractivity />
        {children}
      </body>
    </html>
  );
}
