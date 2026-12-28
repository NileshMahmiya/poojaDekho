import React from "react";
import {
  Fraunces,
  Plus_Jakarta_Sans,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/layout/Providers";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata = {
  title: {
    default: "PoojaDekho — Authentic Vedic Poojas, Panchang & Sacred Services",
    template: "%s | PoojaDekho",
  },
  description:
    "Book authentic Vedic poojas with experienced pandits, explore daily bilingual Panchang in English and Hindi, gift sacred blessings, and track your booking status.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-cream font-sans text-brown antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
