import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandMark";

/**
 * Clean architectural split shell for all authentication pages
 * (/login, /register, /forgot-password, /reset-password).
 */
export function AuthShell({ title, subtitle, children, footer = null }) {
  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-12">
      {/* Left photographic sanctuary column */}
      <aside className="relative hidden overflow-hidden bg-twilight lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-6">
        <Image
          src="/images/temple-sunrise.jpg"
          alt="Carved sandstone Indian temple shikhara and brass bells at golden sunrise"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-twilight/90 via-twilight/30 to-twilight/55"
        />

        <div className="relative z-10 p-10 xl:p-12">
          <BrandLogo tone="light" showTagline />
        </div>

        <div className="relative z-10 max-w-md p-10 xl:p-12">
          <p className="font-display text-2xl leading-snug font-medium text-chalk xl:text-3xl">
            Where devotion meets clarity — every ritual arranged with authentic
            Vedic vidhi and care.
          </p>
        </div>
      </aside>

      {/* Right clean form column */}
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
            Back to Home
          </Link>
        </div>

        <div className="mx-auto my-10 w-full max-w-[420px]">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-brown sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {subtitle}
              </p>
            )}
          </div>

          <div className="hairline-panel p-6 sm:p-8">{children}</div>

          {footer && (
            <div className="mt-6 text-center text-sm text-ink-muted">
              {footer}
            </div>
          )}
        </div>

        <p className="text-center text-xs text-ink-muted">
          &copy; {new Date().getFullYear()} PoojaDekho
        </p>
      </main>
    </div>
  );
}
