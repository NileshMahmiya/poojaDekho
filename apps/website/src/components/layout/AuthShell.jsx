import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BrandLogo, LotusDivider } from "@/components/ui/BrandMark";

/**
 * Shared editorial split shell for all authentication pages
 * (/login, /register, /forgot-password, /reset-password)
 * so every auth route carries an identical, serene heritage identity.
 */
export function AuthShell({
  title,
  subtitle,
  eyebrow = "PoojaDekho",
  children,
  footer = null,
}) {
  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-12">
      {/* Left heritage visual panel */}
      <aside className="relative hidden overflow-hidden bg-brown lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-6">
        <Image
          src="/images/sacred-diya.jpg"
          alt="Hand-hammered brass diya lamp with marigold petals on carved sandstone in morning sunlight"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center opacity-85"
        />
        {/* Warm sandalwood scrim so typography stays effortlessly legible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(46,27,19,0.58) 0%, rgba(46,27,19,0.18) 42%, rgba(46,27,19,0.88) 100%)",
          }}
        />
        {/* Quiet double hairline inner frame */}
        <div className="pointer-events-none absolute inset-6 border border-gold-light/28" />

        <div className="relative z-10 p-12">
          <BrandLogo tone="light" showTagline />
        </div>

        <div className="relative z-10 max-w-md p-12">
          <p className="font-display text-2xl leading-snug italic text-cream xl:text-3xl">
            &ldquo;Where devotion meets clarity — every ritual performed with
            authentic Vedic vidhi and care.&rdquo;
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold-light/60" />
            <span className="text-[11px] tracking-[0.2em] text-gold-light uppercase">
              Trusted Vedic Services
            </span>
          </div>
        </div>
      </aside>

      {/* Right form column */}
      <main className="flex flex-col justify-between px-5 py-8 sm:px-10 lg:col-span-7 lg:px-16 xl:col-span-6">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <Link
            href="/"
            className="sacred-focus ml-auto inline-flex items-center gap-1.5 rounded-sm text-xs font-medium tracking-[0.08em] text-ink-muted uppercase transition-colors hover:text-saffron"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
            Back to Home
          </Link>
        </div>

        <div className="mx-auto my-10 w-full max-w-[440px] animate-sacred-in">
          <div className="mb-7 text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-brown sm:text-[2.6rem]">
              {title}
            </h1>
            <LotusDivider className="my-3" />
            {subtitle && (
              <p className="text-sm leading-relaxed text-ink-muted">
                {subtitle}
              </p>
            )}
          </div>

          <div className="sacred-frame rounded-sm p-7 sm:p-9">{children}</div>

          {footer && (
            <div className="mt-6 text-center text-sm text-ink-muted">
              {footer}
            </div>
          )}
        </div>

        <p className="text-center text-[11px] tracking-[0.06em] text-ink-muted/80">
          &copy; {new Date().getFullYear()} PoojaDekho &middot; Sacred rituals
          with devotion
        </p>
      </main>
    </div>
  );
}
