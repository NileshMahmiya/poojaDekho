"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { AlertBanner } from "@/components/ui/AlertBanner";
import { SacredEmblem } from "@/components/ui/BrandMark";
import { StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { poojaService } from "@/services/pooja.service";
import { extractErrorMessage, getMediaUrl } from "@/lib/media";

export function PoojaCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";

  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });
  const [poojas, setPoojas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setActiveCategory(searchParams.get("category") || "");
    setPage(1);
  }, [searchParams]);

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
        limit: 12,
        search,
        category: activeCategory,
      });
      setPoojas(Array.isArray(res?.poojas) ? res.poojas : []);
      if (res?.pagination) setPagination(res.pagination);
    } catch (err) {
      setError(
        extractErrorMessage(
          err,
          "Could not load poojas right now. Please try again."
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

  const filterOptions = [
    { _id: "", categoryName: "All poojas" },
    ...categories,
  ];

  return (
    <section className="bg-cream py-8 sm:py-12">
      <Container>
        {/* Rounded Search & Category Filter Bar */}
        <div className="flex flex-col gap-4 rounded-[22px] border border-gold/28 bg-ivory p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-saffron"
              strokeWidth={1.9}
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search poojas, e.g. Griha Pravesh"
              aria-label="Search poojas"
              className="min-h-[44px] w-full rounded-full border border-rule bg-cream/60 py-2 pr-4 pl-10 text-sm text-charcoal placeholder:text-ink-muted/65 focus:border-saffron focus:bg-white focus:ring-2 focus:ring-saffron/15 focus:outline-none"
            />
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {filterOptions.map((cat) => {
                const active = activeCategory === cat._id;
                return (
                  <button
                    key={cat._id || "all"}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat._id);
                      setPage(1);
                    }}
                    className={`relative min-h-[36px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                      active
                        ? "text-white"
                        : "border border-rule bg-cream/55 text-ink-muted hover:border-gold hover:text-charcoal"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-forest"
                      />
                    )}
                    <span className="relative z-10">{cat.categoryName}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-[20px] border border-gold/20 bg-ivory p-2.5 shadow-[var(--shadow-card)]"
                >
                  <div className="aspect-[16/10] animate-pulse rounded-[14px] bg-sandstone" />
                  <div className="space-y-2.5 p-3">
                    <div className="h-3 w-16 animate-pulse rounded-full bg-sandstone" />
                    <div className="h-5 w-3/4 animate-pulse rounded-full bg-sandstone" />
                    <div className="h-8 w-full animate-pulse rounded-xl bg-sandstone/70" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <AlertBanner type="error" message={error} className="mx-auto max-w-xl" />
          ) : poojas.length === 0 ? (
            <div className="mx-auto max-w-md rounded-[24px] border border-gold/28 bg-ivory p-10 text-center shadow-[var(--shadow-card)]">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron-soft text-saffron">
                <SacredEmblem className="h-7 w-7" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                No matching poojas found
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Try a different search word or switch back to all poojas.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setSearch("");
                  setActiveCategory("");
                }}
                className="sacred-focus mt-5 inline-flex h-10 cursor-pointer items-center rounded-full bg-saffron px-5 text-xs font-semibold text-white transition-colors hover:bg-saffron-deep"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <StaggerGroup
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                stagger={0.045}
              >
                {poojas.map((pooja) => {
                  const thumb = getMediaUrl(pooja.poojaThumbnail);
                  const featured = Boolean(pooja.isMostSelling);
                  return (
                    <StaggerItem key={pooja._id}>
                      <Link
                        href={`/poojas/${pooja._id}`}
                        className="sacred-focus pooja-card group flex h-full flex-col p-2.5"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-sandstone">
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumb}
                              alt={pooja.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.05]"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-gold">
                              <SacredEmblem className="h-9 w-9 opacity-60" />
                            </div>
                          )}
                          {featured && (
                            <span className="absolute top-2.5 left-2.5 rounded-full bg-forest/92 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
                              Popular
                            </span>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col px-2 pt-3.5 pb-1.5">
                          <p className="truncate text-[11px] font-semibold tracking-wide text-gold uppercase">
                            {pooja.poojaCategory?.categoryName || "Vedic ritual"}
                          </p>
                          <h2 className="mt-1 line-clamp-1 font-display text-[1.32rem] leading-snug font-semibold text-charcoal transition-colors duration-250 group-hover:text-saffron">
                            {pooja.title}
                          </h2>
                          <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted">
                            {pooja.poojaDescription}
                          </p>

                          <div className="mt-3.5 flex items-center justify-between border-t border-gold/20 pt-3">
                            <div>
                              <span className="block text-[10px] font-medium text-ink-muted">
                                {pooja.price ? "Starting from" : "Consultation"}
                              </span>
                              <span className="tabular-nums text-sm font-bold text-charcoal">
                                {pooja.price ? `₹${pooja.price}` : "On request"}
                              </span>
                            </div>
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 text-charcoal transition-colors duration-250 group-hover:border-saffron group-hover:bg-saffron group-hover:text-white">
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5"
                                strokeWidth={1.9}
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>

              {pagination.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="sacred-focus min-h-[40px] cursor-pointer rounded-full border border-gold/40 bg-ivory px-5 text-xs font-semibold text-charcoal transition-colors hover:border-saffron hover:text-saffron disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="tabular-nums rounded-full bg-sandstone px-4 py-1.5 text-xs font-semibold text-charcoal">
                    Page {page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="sacred-focus min-h-[40px] cursor-pointer rounded-full border border-gold/40 bg-ivory px-5 text-xs font-semibold text-charcoal transition-colors hover:border-saffron hover:text-saffron disabled:cursor-not-allowed disabled:opacity-40"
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
