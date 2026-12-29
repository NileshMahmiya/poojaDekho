"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandMark";

export function AuthShell({ title, subtitle, children, footer = null }) {
  return (
    <div className="grid min-h-screen bg-void lg:grid-cols-12">
      {/* Left dark sanctuary photographic panel */}
      <aside className="relative hidden overflow-hidden bg-[#090C14] lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-6">
        <Image
          src="/images/temple-sunrise.jpg"
          alt="Ancient carved sandstone Indian temple at sunrise"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#07080D]/95 via-[#07080D]/45 to-saffron/15"
        />

        {/* Subtle orbital rings overlay */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="orbit-cw pointer-events-none absolute -right-40 -bottom-40 h-[560px] w-[560px] text-white/15"
          fill="none"
        >
          <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 10" />
          <circle cx="300" cy="300" r="180" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="540" cy="300" r="3" fill="#ff6b1a" />
        </svg>

        <div className="relative z-10 p-10 xl:p-12">
          <BrandLogo showTagline />
        </div>

        <div className="relative z-10 max-w-md p-10 xl:p-12">
          <p className="font-display text-2xl leading-snug font-medium text-chalk xl:text-3xl">
            Timeless Vedic rituals brought into the future — transparent,
            effortless, and deeply sacred.
          </p>
        </div>
      </aside>

      {/* Right smoked-glass auth form column */}
      <main className="relative flex flex-col justify-between overflow-hidden px-5 py-8 sm:px-10 lg:col-span-7 lg:px-16 xl:col-span-6">
        <div
          aria-hidden="true"
          className="star-grid pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-[320px] w-[320px] rounded-full bg-saffron/14 blur-3xl"
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <Link
            href="/"
            className="sacred-focus ml-auto inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-mist transition-colors hover:text-chalk"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
            Back to Home
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto my-10 w-full max-w-[430px]"
        >
          <div className="mb-7">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] text-chalk sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-mist">
                {subtitle}
              </p>
            )}
          </div>

          <div className="glass-panel p-6 sm:p-8">{children}</div>

          {footer && (
            <div className="mt-6 text-center text-sm text-mist">{footer}</div>
          )}
        </motion.div>

        <p className="relative z-10 text-center text-xs text-mist/75">
          &copy; {new Date().getFullYear()} PoojaDekho
        </p>
      </main>
    </div>
  );
}
