import React from "react";
import {
  Cormorant_Garamond,
  Manrope,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/layout/Providers";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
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
    default: "PoojaDekho | Book authentic Vedic poojas and daily Panchang",
    template: "%s | PoojaDekho",
  },
  description:
    "Book Vedic poojas online with experienced pandits, read daily Panchang in English and Hindi, gift ceremonies to family, and track booking status with a booking ID.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-cream font-sans text-charcoal antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
