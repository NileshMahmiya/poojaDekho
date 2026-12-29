"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandMark";

export function AuthShell({ title, subtitle, children, footer = null }) {
  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-charcoal lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-6">
        <Image
          src="/images/temple-sunrise.jpg"
          alt="Carved sandstone Indian temple courtyard at sunrise"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/88 via-charcoal/25 to-charcoal/50"
        />

        <div className="relative z-10 p-10 xl:p-12">
          <BrandLogo tone="light" showTagline />
        </div>

        <div className="relative z-10 max-w-md p-10 xl:p-12">
          <p className="font-display text-2xl leading-snug font-normal text-chalk xl:text-3xl">
            Manage your pooja bookings, profile details, and saved dates in one
            place.
          </p>
        </div>
      </aside>

      <main className="flex flex-col justify-between px-5 py-8 sm:px-10 lg:col-span-7 lg:px-16 xl:col-span-6">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <Link
            href="/"
            className="sacred-focus ml-auto inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-ink-muted transition-colors hover:text-brown"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
            Back to home
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-10 w-full max-w-[420px]"
        >
          <div className="mb-8">
            <h1 className="font-display text-3xl font-medium tracking-[-0.02em] text-brown sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {subtitle}
              </p>
            )}
          </div>

          <div className="editorial-panel p-6 sm:p-8">{children}</div>

          {footer && (
            <div className="mt-6 text-center text-sm text-ink-muted">
              {footer}
            </div>
          )}
        </motion.div>

        <p className="text-center text-xs text-ink-muted">
          &copy; {new Date().getFullYear()} PoojaDekho
        </p>
      </main>
    </div>
  );
}
