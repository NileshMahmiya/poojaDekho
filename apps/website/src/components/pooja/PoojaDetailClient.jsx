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
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="aspect-[4/3] animate-pulse rounded-[6px] bg-parchment lg:col-span-6" />
          <div className="space-y-4 lg:col-span-6">
            <div className="h-4 w-28 animate-pulse rounded bg-parchment" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-parchment" />
            <div className="h-32 w-full animate-pulse rounded bg-parchment" />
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
    <section className="bg-cream py-12 sm:py-16">
      <Container>
        <Link
          href="/book-pooja"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-brown"
        >
          <ArrowLeft className="h-4 w-4" />
          All poojas
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-parchment">
              {activeImg ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeImg}
                  alt={pooja.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-ink-muted">
                  <SacredEmblem className="h-12 w-12 opacity-45" />
                </div>
              )}
              {pooja.isMostSelling && (
                <span className="absolute top-4 left-4 rounded-[2px] bg-charcoal px-3 py-1 text-xs font-medium text-chalk">
                  Most selling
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
                    className={`aspect-square cursor-pointer overflow-hidden rounded-[4px] border-2 transition-colors ${
                      activeImg === url
                        ? "border-saffron"
                        : "border-transparent hover:border-rule"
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
              <p className="text-sm font-medium text-ink-muted">
                {pooja.poojaCategory?.categoryName || "Vedic ritual"}
              </p>
              <h1 className="mt-1.5 font-display text-4xl font-medium tracking-[-0.02em] text-brown sm:text-5xl">
                {pooja.title}
              </h1>
              <p className="tabular-nums mt-3 font-display text-3xl font-medium text-saffron">
                {pooja.price ? `₹${pooja.price}` : "Price on request"}
              </p>
              <div className="mt-6 max-w-[65ch] border-t border-rule pt-6 text-base leading-relaxed whitespace-pre-line text-ink">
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
