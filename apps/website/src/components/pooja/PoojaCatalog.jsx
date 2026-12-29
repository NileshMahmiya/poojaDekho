"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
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

  const filterOptions = [
    { _id: "", categoryName: "All Offerings" },
    ...categories,
  ];

  return (
    <section className="bg-void py-14 sm:py-18">
      <Container>
        <div className="flex flex-col gap-6 pb-10">
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-mist"
              strokeWidth={1.9}
            />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search rituals (e.g. Griha Pravesh, Rudrabhishek)"
              aria-label="Search poojas"
              className="min-h-[48px] w-full rounded-xl border border-white/12 bg-[#0F1320] py-2.5 pr-4 pl-11 text-sm text-chalk placeholder:text-mist/60 focus:border-saffron focus:ring-2 focus:ring-saffron/20 focus:outline-none"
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
                      active ? "text-white" : "border border-white/12 bg-white/[0.03] text-mist hover:text-chalk"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="absolute inset-0 -z-0 rounded-full bg-saffron"
                      />
                    )}
                    <span className="relative z-10">{cat.categoryName}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-panel overflow-hidden">
                <div className="aspect-[4/3] animate-pulse bg-white/5" />
                <div className="space-y-3 p-5">
                  <div className="h-3 w-20 animate-pulse rounded bg-white/8" />
                  <div className="h-6 w-3/4 animate-pulse rounded bg-white/8" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <AlertBanner type="error" message={error} className="max-w-xl" />
        ) : poojas.length === 0 ? (
          <SpotlightCard className="max-w-lg p-10">
            <SacredEmblem className="h-9 w-9 text-saffron" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-chalk">
              No matching rituals found
            </h2>
            <p className="mt-2 text-sm text-mist">
              Try another search term or explore all available ceremonies.
            </p>
          </SpotlightCard>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {poojas.map((pooja) => {
                const thumb = getMediaUrl(pooja.poojaThumbnail);
                return (
                  <SpotlightCard
                    key={pooja._id}
                    as={Link}
                    href={`/poojas/${pooja._id}`}
                    className="sacred-focus group flex flex-col hover:-translate-y-1.5"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-parchment">
                      {thumb ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={thumb}
                          alt={pooja.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gold-light">
                          <SacredEmblem className="h-10 w-10 opacity-50" />
                        </div>
                      )}
                      {pooja.isMostSelling && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-saffron/45 bg-[#0A0D16]/85 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-md">
                          <span className="h-1.5 w-1.5 rounded-full bg-saffron" />
                          Most Selling
                        </span>
                      )}
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-cyan">
                        {pooja.poojaCategory?.categoryName || "Vedic Ritual"}
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-semibold text-chalk transition-colors group-hover:text-saffron">
                        {pooja.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-mist">
                        {pooja.poojaDescription}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="tabular-nums font-display text-2xl font-semibold text-chalk">
                          {pooja.price ? `₹${pooja.price}` : "Consult"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-saffron/15 px-3 py-1.5 text-xs font-semibold text-saffron transition-all group-hover:bg-saffron group-hover:text-white">
                          Book
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>

            {pagination.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="min-h-[40px] cursor-pointer rounded-xl border border-white/14 bg-white/5 px-4 text-xs font-semibold text-chalk disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="tabular-nums text-xs font-medium text-mist">
                  Page {page} of {pagination.totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="min-h-[40px] cursor-pointer rounded-xl border border-white/14 bg-white/5 px-4 text-xs font-semibold text-chalk disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
