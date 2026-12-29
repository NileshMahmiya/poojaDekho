"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandMark";
import { ImageReveal, Reveal } from "@/components/ui/motion";

export function AuthShell({ title, subtitle, children, footer = null }) {
  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-12">
      <aside className="relative hidden overflow-hidden bg-forest lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-6">
        <ImageReveal immediate duration={1.15} direction="center" className="absolute inset-0">
          <Image
            src="/images/temple-sunrise.jpg"
            alt="Carved sandstone Indian temple courtyard at sunrise"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </ImageReveal>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-charcoal/88 via-forest/28 to-forest-deep/52"
        />

        <div className="relative z-10 p-10 xl:p-12">
          <BrandLogo tone="light" showTagline />
        </div>

        <div className="relative z-10 max-w-md p-10 xl:p-12">
          <p className="font-display text-3xl leading-snug font-medium text-white">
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
            className="sacred-focus ml-auto inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-ivory px-4 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:border-saffron hover:text-saffron"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
            Back to home
          </Link>
        </div>

        <Reveal immediate duration={0.6} y={16} className="mx-auto my-10 w-full max-w-[440px]">
          <div className="mb-7 text-center lg:text-left">
            <h1 className="font-display text-4xl font-semibold tracking-[-0.015em] text-charcoal sm:text-[2.6rem]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {subtitle}
              </p>
            )}
          </div>

          <div className="rounded-[24px] border border-gold/30 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-8">
            {children}
          </div>

          {footer && (
            <div className="mt-6 text-center text-sm text-ink-muted">
              {footer}
            </div>
          )}
        </Reveal>

        <p className="text-center text-xs text-ink-muted">
          &copy; {new Date().getFullYear()} PoojaDekho
        </p>
      </main>
    </div>
  );
}
