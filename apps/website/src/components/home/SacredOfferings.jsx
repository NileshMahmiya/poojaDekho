"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCw } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LotusDivider, SacredEmblem } from "@/components/ui/BrandMark";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { poojaService } from "@/services/pooja.service";
import { extractErrorMessage, getMediaUrl } from "@/lib/media";

function PoojaCard({ pooja }) {
  const imageUrl = getMediaUrl(pooja?.poojaThumbnail);
  const categoryName = pooja?.poojaCategory?.categoryName || "Vedic Ritual";
  const priceDisplay = pooja?.price ? `₹${pooja.price}` : null;

  return (
    <article className="sacred-frame group flex flex-col overflow-hidden rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl}
            alt={pooja.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-parchment text-gold">
            <SacredEmblem className="h-12 w-12 opacity-60" />
            <span className="font-display text-sm italic text-ink-muted">
              PoojaDekho Ritual
            </span>
          </div>
        )}
      </div>

      <div className="relative z-10 flex flex-1 flex-col p-6">
        <p className="text-[11px] font-medium tracking-[0.18em] text-saffron uppercase">
          {categoryName}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-snug font-semibold text-brown">
          {pooja.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
          {pooja.poojaDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-gold/25 pt-4">
          {priceDisplay ? (
            <div>
              <span className="block text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                Dakshina from
              </span>
              <span className="font-display text-xl font-semibold text-brown">
                {priceDisplay}
              </span>
            </div>
          ) : (
            <span className="text-xs text-ink-muted">Custom Dakshina</span>
          )}

          <Link
            href="/register"
            className="sacred-focus inline-flex items-center gap-1.5 rounded-sm text-xs font-medium tracking-[0.1em] text-saffron uppercase transition-colors hover:text-saffron-deep"
          >
            <span>Book Ritual</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function OfferingsSkeleton() {
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-sm border border-gold/20 bg-ivory"
        >
          <div className="aspect-[4/3] w-full animate-pulse bg-parchment" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-24 animate-pulse rounded-sm bg-parchment" />
            <div className="h-6 w-3/4 animate-pulse rounded-sm bg-parchment" />
            <div className="h-4 w-full animate-pulse rounded-sm bg-parchment/80" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SacredOfferings() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [poojas, setPoojas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    poojaService
      .getCategories({ page: 1, limit: 8 })
      .then((data) => {
        if (Array.isArray(data?.categories)) {
          setCategories(data.categories);
        }
      })
      .catch(() => {
        // Categories are optional filter chrome; silent fallback
      });
  }, []);

  const loadPoojas = useCallback(async (categoryId) => {
    setLoading(true);
    setError("");
    try {
      const data = await poojaService.getPoojas({
        page: 1,
        limit: 6,
        category: categoryId,
      });
      setPoojas(Array.isArray(data?.poojas) ? data.poojas : []);
    } catch (err) {
      setError(
        extractErrorMessage(
          err,
          "Unable to load sacred poojas right now. Please ensure the API server is running."
        )
      );
      setPoojas([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPoojas(activeCategory);
  }, [activeCategory, loadPoojas]);

  return (
    <section id="offerings" className="py-20 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.24em] text-saffron uppercase">
            Sacred Offerings
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-brown sm:text-[2.75rem]">
            Poojas &amp; Vedic Anushthans
          </h2>
          <LotusDivider className="my-4" />
          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            Each ritual is prepared according to traditional vidhi, with clear
            guidance on muhurat, sankalp, and required samagri.
          </p>
        </div>

        {/* Calm underline category filter bar */}
        {categories.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter poojas by category"
            className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-b border-gold/25 pb-3"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === ""}
              onClick={() => setActiveCategory("")}
              className={`sacred-focus relative cursor-pointer pb-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                activeCategory === ""
                  ? "text-saffron after:absolute after:right-0 after:-bottom-[13px] after:left-0 after:h-[2px] after:bg-saffron"
                  : "text-ink-muted hover:text-brown"
              }`}
            >
              All Rituals
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat._id}
                onClick={() => setActiveCategory(cat._id)}
                className={`sacred-focus relative cursor-pointer pb-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                  activeCategory === cat._id
                    ? "text-saffron after:absolute after:right-0 after:-bottom-[13px] after:left-0 after:h-[2px] after:bg-saffron"
                    : "text-ink-muted hover:text-brown"
                }`}
              >
                {cat.categoryName}
              </button>
            ))}
          </div>
        )}

        <div className="mt-12">
          {loading ? (
            <OfferingsSkeleton />
          ) : error ? (
            <div className="mx-auto max-w-xl space-y-4 text-center">
              <AlertBanner type="info" message={error} className="text-left" />
              <button
                type="button"
                onClick={() => loadPoojas(activeCategory)}
                className="sacred-focus inline-flex cursor-pointer items-center gap-2 rounded-sm border border-gold/55 px-5 py-2 text-xs font-medium tracking-[0.1em] text-brown uppercase transition-colors hover:border-saffron hover:text-saffron"
              >
                <RotateCw className="h-3.5 w-3.5" />
                Retry Loading
              </button>
            </div>
          ) : poojas.length === 0 ? (
            <div className="sacred-frame mx-auto max-w-lg rounded-sm px-8 py-12 text-center">
              <SacredEmblem className="mx-auto h-11 w-11 text-gold" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-brown">
                Rituals are being curated
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                No poojas are published in this category yet. Please check back
                soon or create an account for updates.
              </p>
            </div>
          ) : (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {poojas.map((pooja) => (
                <PoojaCard key={pooja._id} pooja={pooja} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
