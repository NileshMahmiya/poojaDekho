"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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
        setError(extractErrorMessage(err, "Unable to load this pooja."));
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
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="aspect-[4/3] animate-pulse rounded-sm bg-parchment lg:col-span-6" />
          <div className="space-y-4 lg:col-span-6">
            <div className="h-4 w-28 animate-pulse rounded-sm bg-parchment" />
            <div className="h-10 w-3/4 animate-pulse rounded-sm bg-parchment" />
            <div className="h-32 w-full animate-pulse rounded-sm bg-parchment" />
          </div>
        </div>
      </Container>
    );
  }

  if (error || !pooja) {
    return (
      <Container className="py-20">
        <div className="mx-auto max-w-lg space-y-5 text-center">
          <AlertBanner type="error" message={error || "Pooja not found."} />
          <Link
            href="/book-pooja"
            className="inline-flex items-center gap-2 text-sm font-medium text-saffron hover:underline"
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
    <section className="py-12 sm:py-16">
      <Container>
        <Link
          href="/book-pooja"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase transition-colors hover:text-saffron"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Poojas
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Gallery + Description */}
          <div className="space-y-6 lg:col-span-6">
            <div className="sacred-frame overflow-hidden rounded-sm p-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
                {activeImg ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeImg}
                    alt={pooja.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-gold">
                    <SacredEmblem className="h-14 w-14 opacity-60" />
                  </div>
                )}
              </div>
            </div>

            {uniqueGallery.length > 1 && (
              <div className="grid grid-cols-5 gap-2.5">
                {uniqueGallery.map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setActiveImg(url)}
                    className={`aspect-square cursor-pointer overflow-hidden rounded-sm border transition-colors ${
                      activeImg === url
                        ? "border-saffron ring-2 ring-saffron/25"
                        : "border-gold/30 hover:border-gold"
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

            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-saffron uppercase">
                  {pooja.poojaCategory?.categoryName || "Vedic Ritual"}
                </span>
                {pooja.isMostSelling && (
                  <span className="rounded-sm bg-sindoor px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-cream uppercase">
                    Most Revered
                  </span>
                )}
              </div>
              <h1 className="mt-2 font-display text-4xl font-semibold text-brown sm:text-5xl">
                {pooja.title}
              </h1>
              <p className="mt-3 font-display text-3xl font-semibold text-sindoor">
                {pooja.price ? `₹${pooja.price}` : "On Consultation"}
              </p>
              <div className="mt-5 border-t border-gold/25 pt-5 text-sm leading-[1.85] whitespace-pre-line text-ink sm:text-base">
                {pooja.poojaDescription}
              </div>
            </div>
          </div>

          {/* Right: Direct Guest/User Booking Form */}
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <BookingForm poojaId={pooja._id} poojaTitle={pooja.title} />
          </div>
        </div>
      </Container>
    </section>
  );
}
