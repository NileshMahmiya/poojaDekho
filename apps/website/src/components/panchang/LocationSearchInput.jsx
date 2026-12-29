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
          strokeWidth={1.9}
        />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search city, for example Varanasi or Jaipur"
          aria-label="Search city for Panchang"
          className={`w-full rounded-[4px] border border-rule bg-white pr-9 pl-10 text-sm font-medium text-brown placeholder:text-ink-muted/65 focus:border-saffron focus:ring-2 focus:ring-saffron/15 focus:outline-none ${
            compact ? "min-h-[46px] py-2.5" : "min-h-[44px] py-2.5"
          }`}
        />
        <Search
          className={`pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 ${
            searching ? "animate-pulse text-saffron" : "text-ink-muted/65"
          }`}
          strokeWidth={1.9}
        />
      </div>

      {open && (
        <div className="absolute z-30 mt-1.5 max-h-60 w-full overflow-y-auto rounded-[6px] border border-rule bg-white py-1.5 shadow-[var(--shadow-popover)]">
          {suggestions.length > 0 ? (
            suggestions.map((loc, idx) => (
              <button
                key={`${loc.city}-${loc.latitude}-${idx}`}
                type="button"
                onClick={() => handleChoose(loc)}
                className="flex min-h-[40px] w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-sm text-brown transition-colors hover:bg-parchment"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-saffron" />
                <span className="truncate">{loc.label || loc.city}</span>
              </button>
            ))
          ) : (
            <>
              <p className="px-3.5 py-1.5 text-xs font-semibold text-ink-muted">
                Popular cities
              </p>
              {PANCHANG_CITIES.map((loc) => (
                <button
                  key={loc.city}
                  type="button"
                  onClick={() => handleChoose(loc)}
                  className="flex min-h-[40px] w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-sm text-brown transition-colors hover:bg-parchment"
                >
                  <span className="font-medium">{loc.city}</span>
                  <span className="text-xs text-ink-muted">{loc.state}</span>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
