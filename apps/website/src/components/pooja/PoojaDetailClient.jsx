"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Calendar, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { BookingForm } from "@/components/pooja/BookingForm";
import { poojaService } from "@/services/pooja.service";
import { extractErrorMessage, getMediaUrl } from "@/lib/media";

export function PoojaDetailClient({ id }) {
  const [pooja, setPooja] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    poojaService
      .getPoojaById(id)
      .then((res) => {
        if (!active) return;
        const item = res?.pooja || null;
        setPooja(item);
        setActiveImg(getMediaUrl(item?.poojaThumbnail) || "");
      })
      .catch((err) => {
        if (!active) return;
        setError(extractErrorMessage(err, "Could not load this pooja."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <Container className="py-12">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="aspect-[16/10] animate-pulse rounded-[24px] bg-sandstone lg:col-span-7" />
          <div className="h-[460px] animate-pulse rounded-[24px] bg-sandstone lg:col-span-5" />
        </div>
      </Container>
    );
  }

  if (error || !pooja) {
    return (
      <Container className="py-18">
        <div className="mx-auto max-w-lg space-y-5 rounded-[24px] border border-gold/28 bg-ivory p-8 text-center shadow-[var(--shadow-card)]">
          <AlertBanner type="error" message={error || "Pooja not found."} />
          <Link
            href="/book-pooja"
            className="sacred-focus inline-flex h-11 items-center gap-2 rounded-full bg-saffron px-6 text-sm font-semibold text-white transition-colors hover:bg-saffron-deep"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all poojas
          </Link>
        </div>
      </Container>
    );
  }

  const gallery = [
    pooja.poojaThumbnail,
    ...(Array.isArray(pooja.poojaPhotos) ? pooja.poojaPhotos : []),
  ]
    .filter(Boolean)
    .map(getMediaUrl);

  const uniqueGallery = [...new Set(gallery)];

  return (
    <section className="bg-cream py-8 sm:py-12">
      <Container>
        <Link
          href="/book-pooja"
          className="sacred-focus inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-ivory px-4 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-saffron hover:text-saffron"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All poojas
        </Link>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Gallery + Details Card */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[24px] border border-gold/28 bg-ivory p-3 shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-sandstone">
                {activeImg ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeImg}
                    alt={pooja.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gold">
                    <SacredEmblem className="h-14 w-14 opacity-55" />
                  </div>
                )}
                {pooja.isMostSelling && (
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-forest px-3.5 py-1 text-xs font-semibold text-white">
                    Most selling
                  </span>
                )}
              </div>

              {uniqueGallery.length > 1 && (
                <div className="mt-3 grid grid-cols-5 gap-2.5 sm:grid-cols-6">
                  {uniqueGallery.map((url) => (
                    <button
                      key={url}
                      type="button"
                      onClick={() => setActiveImg(url)}
                      className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                        activeImg === url
                          ? "border-saffron shadow-sm"
                          : "border-transparent opacity-80 hover:border-gold hover:opacity-100"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={url}
                        alt={pooja.title}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-[24px] border border-gold/28 bg-ivory p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex rounded-full bg-sandstone px-3.5 py-1 text-xs font-semibold text-charcoal">
                  {pooja.poojaCategory?.categoryName || "Vedic ritual"}
                </span>
                <span className="tabular-nums rounded-full bg-saffron-soft px-4 py-1.5 font-sans text-lg font-bold text-saffron">
                  {pooja.price ? `₹${pooja.price}` : "Price on request"}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl leading-[1.1] font-semibold text-charcoal sm:text-5xl">
                {pooja.title}
              </h1>

              <div className="mt-5 border-t border-gold/25 pt-5 text-[15px] leading-relaxed whitespace-pre-line text-ink">
                {pooja.poojaDescription}
              </div>

              <div className="mt-6 grid gap-3 border-t border-gold/25 pt-5 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, label: "Razorpay checkout" },
                  { icon: Mail, label: "Booking ID emailed" },
                  { icon: Calendar, label: "Flexible date" },
                ].map((perk) => {
                  const Icon = perk.icon;
                  return (
                    <div
                      key={perk.label}
                      className="flex items-center gap-2.5 rounded-2xl bg-sandstone/65 px-3.5 py-2.5 text-xs font-semibold text-charcoal"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-saffron" strokeWidth={1.8} />
                      <span>{perk.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Sticky Booking Form */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <BookingForm poojaId={pooja._id} poojaTitle={pooja.title} />
          </div>
        </div>
      </Container>
    </section>
  );
}
