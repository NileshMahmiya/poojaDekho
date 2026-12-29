import React from "react";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/layout/Providers";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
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
    default: "PoojaDekho — Futuristic Vedic Rituals, Live Panchang & Sacred Services",
    template: "%s | PoojaDekho",
  },
  description:
    "Experience authentic Vedic poojas with modern precision — live bilingual Panchang in English and Hindi, guest booking with instant Booking ID tracking, and experienced acharyas.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jakarta.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-void font-sans text-chalk antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
