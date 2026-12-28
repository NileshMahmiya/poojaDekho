import React from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/layout/Providers";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: "PoojaDekho — Authentic Vedic Poojas & Sacred Services",
    template: "%s | PoojaDekho",
  },
  description:
    "Discover and book authentic Vedic poojas with experienced pandits, sacred samagri guides, devotional books, and daily Panchang wisdom.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-cream font-sans text-brown antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
