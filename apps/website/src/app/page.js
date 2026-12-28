import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";
import { LotusDivider, MandalaWatermark } from "@/components/ui/BrandMark";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        {/* Phase 4 Foundation Hero Preview — expands into full live-API homepage in Phase 5 */}
        <section className="relative overflow-hidden py-16 sm:py-24">
          <MandalaWatermark className="pointer-events-none absolute top-1/2 -left-44 h-[520px] w-[520px] -translate-y-1/2 text-gold opacity-[0.06]" />

          <Container className="relative grid items-center gap-12 lg:grid-cols-12">
            <div className="animate-sacred-in lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.24em] text-saffron uppercase">
                Parampara &middot; Purity &middot; Precision
              </p>
              <h1 className="mt-4 font-display text-5xl leading-[1.08] font-semibold text-brown sm:text-6xl">
                Timeless Vedic rituals, performed with{" "}
                <span className="italic text-saffron">devotion</span> and care.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink">
                PoojaDekho brings authentic temple traditions into your home —
                experienced pandits, proper muhurat guidance, pure samagri
                lists, and devotional literature in one serene sanctuary.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/register"
                  className="sacred-focus rounded-sm border border-saffron bg-saffron px-7 py-3 text-sm font-medium tracking-[0.04em] text-cream shadow-[var(--shadow-btn)] transition-colors hover:border-saffron-deep hover:bg-saffron-deep"
                >
                  Begin Your Journey
                </Link>
                <Link
                  href="/login"
                  className="sacred-focus rounded-sm border border-brown/35 px-7 py-3 text-sm font-medium tracking-[0.04em] text-brown transition-colors hover:border-saffron hover:text-saffron"
                >
                  Sign In to Account
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <div className="temple-arch relative mx-auto aspect-[3/4] max-w-[380px] overflow-hidden border border-gold/45 bg-brown p-2 shadow-[var(--shadow-sacred)]">
                <div className="temple-arch relative h-full w-full overflow-hidden border border-gold-light/35">
                  <Image
                    src="/images/sacred-diya.jpg"
                    alt="Lit brass diya with fresh marigold petals and kalash in soft morning sunlight"
                    fill
                    priority
                    sizes="(min-width: 1024px) 380px, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Quiet tradition band confirming theme foundation */}
        <section id="tradition" className="jaali-surface border-y border-gold/25 py-16">
          <Container className="text-center">
            <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
              Shraddha &amp; Vidhi
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-brown sm:text-4xl">
              Crafted for Sacred Moments
            </h2>
            <LotusDivider className="my-5" />
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink sm:text-base">
              Full pooja catalog, daily mantra, and Panchang sections connect
              next in Phase 5, followed by Login, Registration, Forgot Password,
              and Reset Password flows in Phases 6 &amp; 7.
            </p>
          </Container>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
