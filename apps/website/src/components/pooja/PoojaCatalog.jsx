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
    <section className="bg-cream py-14 sm:py-18">
      <Container>
        <div className="flex flex-col gap-6 border-b border-rule pb-8">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.8}
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search poojas, for example Griha Pravesh"
              aria-label="Search poojas"
              className="min-h-[46px] w-full rounded-[4px] border border-rule bg-white py-2.5 pr-4 pl-10 text-sm text-brown placeholder:text-ink-muted/65 focus:border-saffron focus:ring-2 focus:ring-saffron/15 focus:outline-none"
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
                    className={`relative min-h-[38px] cursor-pointer rounded-full px-4 text-xs font-semibold transition-colors ${
                      active
                        ? "text-white"
                        : "border border-rule bg-white text-ink-muted hover:text-brown"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-charcoal"
                      />
                    )}
                    <span className="relative z-10">{cat.categoryName}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-[4/3] animate-pulse rounded-[6px] bg-parchment" />
                  <div className="h-3 w-20 animate-pulse rounded bg-parchment" />
                  <div className="h-6 w-3/4 animate-pulse rounded bg-parchment" />
                </div>
              ))}
            </div>
          ) : error ? (
            <AlertBanner type="error" message={error} className="max-w-xl" />
          ) : poojas.length === 0 ? (
            <div className="editorial-panel max-w-lg p-10">
              <SacredEmblem className="h-8 w-8 text-saffron" />
              <h2 className="mt-4 font-display text-2xl font-medium text-brown">
                No matching poojas found
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                Try a different search word or select all poojas.
              </p>
            </div>
          ) : (
            <>
              <StaggerGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
                {poojas.map((pooja) => {
                  const thumb = getMediaUrl(pooja.poojaThumbnail);
                  const featured = Boolean(pooja.isMostSelling);
                  return (
                    <StaggerItem key={pooja._id}>
                      <Link
                        href={`/poojas/${pooja._id}`}
                        className={`sacred-focus group flex h-full flex-col overflow-hidden ${
                          featured ? "pooja-card-featured" : "pooja-card"
                        }`}
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-sandstone">
                          {thumb ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={thumb}
                              alt={pooja.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-gold">
                              <SacredEmblem className="h-10 w-10 opacity-60" />
                            </div>
                          )}
                          {featured && (
                            <span className="absolute top-3 left-3 rounded-[2px] bg-forest px-2.5 py-1 text-[11px] font-semibold text-white">
                              Most selling
                            </span>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <p className="text-xs font-semibold text-gold">
                            {pooja.poojaCategory?.categoryName || "Vedic ritual"}
                          </p>
                          <h2 className="mt-1 font-display text-2xl font-semibold text-charcoal transition-colors duration-300 group-hover:text-saffron">
                            {pooja.title}
                          </h2>
                          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-muted">
                            {pooja.poojaDescription}
                          </p>
                          <div className="mt-4 flex items-center justify-between border-t border-gold/30 pt-3.5">
                            <span className="tabular-nums text-sm font-bold text-charcoal">
                              {pooja.price ? `₹${pooja.price}` : "Price on request"}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron">
                              <span>View and book</span>
                              <ArrowRight className="h-4 w-4 transition-transform duration-350 ease-out group-hover:translate-x-1.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>

              {pagination.totalPages > 1 && (
                <div className="mt-14 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="min-h-[40px] cursor-pointer rounded-[4px] border border-rule bg-white px-4 text-xs font-semibold text-brown disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <span className="tabular-nums text-xs font-medium text-ink-muted">
                    Page {page} of {pagination.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="min-h-[40px] cursor-pointer rounded-[4px] border border-rule bg-white px-4 text-xs font-semibold text-brown disabled:cursor-not-allowed disabled:opacity-45"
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
