import React from "react";
import {
  Newsreader,
  Plus_Jakarta_Sans,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/layout/Providers";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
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
      className={`${newsreader.variable} ${jakarta.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-cream font-sans text-brown antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
