"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { poojaService } from "@/services/pooja.service";
import { extractErrorMessage, getMediaUrl } from "@/lib/media";

export function PoojaCatalog() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });
  const [poojas, setPoojas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    poojaService
      .getCategories({ page: 1, limit: 24 })
      .then((res) => setCategories(res?.categories || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadPoojas = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await poojaService.getPoojas({
        page,
        limit: 9,
        search,
        category: activeCategory,
      });
      setPoojas(Array.isArray(res?.poojas) ? res.poojas : []);
      if (res?.pagination) setPagination(res.pagination);
    } catch (err) {
      setError(
        extractErrorMessage(
          err,
          "Unable to load pooja offerings right now. Please try again."
        )
      );
      setPoojas([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, activeCategory]);

  useEffect(() => {
    loadPoojas();
  }, [loadPoojas]);

  return (
    <section className="py-14 sm:py-18">
      <Container>
        {/* Search & Filter Bar */}
        <div className="flex flex-col gap-6 border-b border-gold/25 pb-6">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron"
              strokeWidth={1.7}
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search rituals (e.g. Griha Pravesh, Rudrabhishek)"
              aria-label="Search poojas"
              className="w-full rounded-sm border border-gold/45 bg-ivory py-2.5 pl-10 pr-4 text-sm text-brown placeholder:text-ink-muted/60 focus:border-saffron focus:ring-2 focus:ring-saffron/15 focus:outline-none"
            />
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("");
                  setPage(1);
                }}
                className={`cursor-pointer border-b-2 pb-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  activeCategory === ""
                    ? "border-sindoor text-sindoor"
                    : "border-transparent text-ink-muted hover:text-brown"
                }`}
              >
                All Offerings
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat._id);
                    setPage(1);
                  }}
                  className={`cursor-pointer border-b-2 pb-1 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                    activeCategory === cat._id
                      ? "border-sindoor text-sindoor"
                      : "border-transparent text-ink-muted hover:text-brown"
                  }`}
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-sm border border-gold/25 bg-ivory"
                >
                  <div className="aspect-[4/3] animate-pulse bg-parchment" />
                  <div className="space-y-2.5 p-5">
                    <div className="h-3 w-20 animate-pulse rounded-sm bg-parchment" />
                    <div className="h-6 w-3/4 animate-pulse rounded-sm bg-parchment" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <AlertBanner type="error" message={error} className="max-w-xl" />
          ) : poojas.length === 0 ? (
            <div className="sacred-frame mx-auto max-w-lg rounded-sm px-8 py-14 text-center">
              <SacredEmblem className="mx-auto h-11 w-11 text-gold" />
              <h2 className="mt-4 font-display text-2xl font-semibold text-brown">
                No matching rituals found
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Try another search term or explore all available ceremonies.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {poojas.map((pooja) => {
                  const thumb = getMediaUrl(pooja.poojaThumbnail);
                  return (
                    <Link
                      key={pooja._id}
                      href={`/poojas/${pooja._id}`}
                      className="sacred-frame sacred-focus group flex flex-col overflow-hidden rounded-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/70"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
                        {thumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={thumb}
                            alt={pooja.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-gold">
                            <SacredEmblem className="h-11 w-11 opacity-60" />
                          </div>
                        )}
                        {pooja.isMostSelling && (
                          <span className="absolute top-3 left-3 rounded-sm bg-sindoor px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-cream uppercase">
                            Most Revered
                          </span>
                        )}
                      </div>

                      <div className="relative z-10 flex flex-1 flex-col p-6">
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-saffron uppercase">
                          {pooja.poojaCategory?.categoryName || "Vedic Ritual"}
                        </p>
                        <h2 className="mt-1.5 font-display text-2xl font-semibold text-brown">
                          {pooja.title}
                        </h2>
                        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
                          {pooja.poojaDescription}
                        </p>
                        <div className="mt-5 flex items-center justify-between border-t border-gold/25 pt-4">
                          <span className="font-display text-xl font-semibold text-brown">
                            {pooja.price ? `₹${pooja.price}` : "On Consultation"}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.1em] text-saffron uppercase">
                            View &amp; Book
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {pagination.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="cursor-pointer rounded-sm border border-gold/45 px-4 py-2 text-xs font-medium text-brown disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <span className="text-xs text-ink-muted">
                    Page {page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="cursor-pointer rounded-sm border border-gold/45 px-4 py-2 text-xs font-medium text-brown disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
