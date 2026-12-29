"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { searchService } from "@/services/search.service";
import { PANCHANG_CITIES } from "@/services/panchang.service";

export function LocationSearchInput({ value, onSelect, compact = false }) {
  const [query, setQuery] = useState(value?.city || "");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    setQuery(value?.city || "");
  }, [value?.city]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2 || trimmed === value?.city) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const results = await searchService.searchLocations(trimmed);
        setSuggestions(results);
        setOpen(true);
      } catch {
        setSuggestions([]);
      } finally {
        setSearching(false);
      }
    }, 320);

    return () => clearTimeout(timer);
  }, [query, value?.city]);

  const handleChoose = (loc) => {
    setQuery(loc.city);
    setOpen(false);
    setSuggestions([]);
    onSelect(loc);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <MapPin
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-saffron"
          strokeWidth={2}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search city (e.g. Varanasi, Jaipur)"
          aria-label="Search city for Panchang"
          className={`w-full rounded-xl border border-white/12 bg-[#080A12] pr-9 pl-10 text-sm font-medium text-chalk placeholder:text-mist/55 focus:border-saffron focus:ring-2 focus:ring-saffron/20 focus:outline-none ${
            compact ? "min-h-[46px] py-2.5" : "min-h-[44px] py-2.5"
          }`}
        />
        <Search
          className={`pointer-events-none absolute top-1/2 right-3.5 h-3.5 w-3.5 -translate-y-1/2 ${
            searching ? "animate-pulse text-saffron" : "text-mist/60"
          }`}
          strokeWidth={1.9}
        />
      </div>

      {open && (
        <div className="absolute z-30 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-white/12 bg-[#0F1320]/98 py-1.5 shadow-[var(--shadow-popover)] backdrop-blur-xl">
          {suggestions.length > 0 ? (
            suggestions.map((loc, idx) => (
              <button
                key={`${loc.city}-${loc.latitude}-${idx}`}
                type="button"
                onClick={() => handleChoose(loc)}
                className="flex min-h-[40px] w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-sm text-chalk transition-colors hover:bg-white/8"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-saffron" />
                <span className="truncate">{loc.label || loc.city}</span>
              </button>
            ))
          ) : (
            <>
              <p className="px-3.5 py-1.5 text-[11px] font-semibold text-mist">
                Popular cities
              </p>
              {PANCHANG_CITIES.map((loc) => (
                <button
                  key={loc.city}
                  type="button"
                  onClick={() => handleChoose(loc)}
                  className="flex min-h-[40px] w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-sm text-chalk transition-colors hover:bg-white/8"
                >
                  <span className="font-medium">{loc.city}</span>
                  <span className="text-xs text-mist">{loc.state}</span>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
