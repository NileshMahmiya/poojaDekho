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
      <Container className="pt-28 pb-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="aspect-[4/3] animate-pulse rounded-2xl bg-white/6 lg:col-span-6" />
          <div className="space-y-4 lg:col-span-6">
            <div className="h-4 w-28 animate-pulse rounded bg-white/8" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-white/8" />
            <div className="h-32 w-full animate-pulse rounded bg-white/8" />
          </div>
        </div>
      </Container>
    );
  }

  if (error || !pooja) {
    return (
      <Container className="pt-32 pb-20">
        <div className="mx-auto max-w-lg space-y-5 text-center">
          <AlertBanner type="error" message={error || "Pooja not found."} />
          <Link
            href="/book-pooja"
            className="inline-flex items-center gap-2 text-sm font-semibold text-saffron hover:underline"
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
    <section className="bg-void pt-28 pb-18">
      <Container>
        <Link
          href="/book-pooja"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-mist transition-colors hover:text-chalk"
        >
          <ArrowLeft className="h-4 w-4" />
          All poojas
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/12 bg-parchment">
              {activeImg ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeImg}
                  alt={pooja.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-gold-light">
                  <SacredEmblem className="h-12 w-12 opacity-50" />
                </div>
              )}
              {pooja.isMostSelling && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-saffron/45 bg-[#0A0D16]/85 px-3 py-1 text-xs font-semibold text-gold-light backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-saffron" />
                  Most Selling
                </span>
              )}
            </div>

            {uniqueGallery.length > 1 && (
              <div className="grid grid-cols-5 gap-2.5">
                {uniqueGallery.map((url) => (
                  <button
                    key={url}
                    type="button"
                    onClick={() => setActiveImg(url)}
                    className={`aspect-square cursor-pointer overflow-hidden rounded-xl border-2 transition-colors ${
                      activeImg === url
                        ? "border-saffron"
                        : "border-white/10 hover:border-white/30"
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
              <p className="text-sm font-medium text-cyan">
                {pooja.poojaCategory?.categoryName || "Vedic Ritual"}
              </p>
              <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-[-0.03em] text-chalk sm:text-5xl">
                {pooja.title}
              </h1>
              <p className="tabular-nums mt-3 font-display text-3xl font-semibold text-gold-light">
                {pooja.price ? `₹${pooja.price}` : "On Consultation"}
              </p>
              <div className="mt-6 max-w-[65ch] border-t border-white/10 pt-6 text-base leading-relaxed whitespace-pre-line text-ink">
                {pooja.poojaDescription}
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <BookingForm poojaId={pooja._id} poojaTitle={pooja.title} />
          </div>
        </div>
      </Container>
    </section>
  );
}
