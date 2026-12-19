/**
 * HeroSearchFilter
 *
 * Clean, airy floating search strip with soft ice-blue input wells
 * and a high-contrast golden-sun Search button.
 */

"use client";

import { useState, useRef, useEffect } from "react";
import { MapPin, CalendarDays, Users, Search, ChevronDown, Check } from "lucide-react";
import { cn } from "../lib/cn";

export interface DestinationOption {
  value: string;
  label: string;
}

export interface SearchFilters {
  destinationSlug: string;
  departureDate: string;
  travelerCount: number;
}

export interface HeroSearchFilterProps {
  destinations: DestinationOption[];
  value?: Partial<SearchFilters>;
  onChange?: (filters: SearchFilters) => void;
  onSearch?: (filters: SearchFilters) => void;
  className?: string;
}

const DEFAULT_FILTERS: SearchFilters = {
  destinationSlug: "",
  departureDate: "",
  travelerCount: 1,
};

export function HeroSearchFilter({
  destinations,
  value,
  onChange,
  onSearch,
  className,
}: HeroSearchFilterProps) {
  const [internal, setInternal] = useState<SearchFilters>({
    ...DEFAULT_FILTERS,
    ...value,
  });
  const [destOpen, setDestOpen] = useState(false);
  const destRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!destOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(e.target as Node)) {
        setDestOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDestOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [destOpen]);

  const selectedDestinationLabel =
    destinations.find((d) => d.value === internal.destinationSlug)?.label || "Any destination";

  const update = (patch: Partial<SearchFilters>) => {
    const next = { ...internal, ...patch };
    setInternal(next);
    onChange?.(next);
  };

  const handleSearch = () => {
    onSearch?.(internal);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div
      role="search"
      aria-label="Search for tour packages"
      className={cn(
        "relative flex flex-col md:flex-row items-stretch rounded-xl bg-wash-input border border-sky-100/80 shadow-search-bar",
        className
      )}
      onKeyDown={handleKeyDown}
    >
      <div
        ref={destRef}
        className={cn("relative flex flex-1 items-center gap-3 px-4 py-3.5 md:border-e md:border-slate-200/80", destOpen && "z-40")}
      >
        <MapPin className="h-4 w-4 shrink-0 text-cobalt" aria-hidden />
        <div className="flex-1 min-w-0">
          <label htmlFor="search-destination" className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Destination
          </label>
          <button
            id="search-destination"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={destOpen}
            onClick={() => setDestOpen((prev) => !prev)}
            className="flex w-full items-center justify-between gap-2 bg-transparent text-left text-sm font-medium text-ink-heading focus:outline-none cursor-pointer"
          >
            <span className="truncate">{selectedDestinationLabel}</span>
            <ChevronDown
              className={cn("h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150", destOpen && "rotate-180 text-cobalt")}
            />
          </button>

          {destOpen && (
            <div
              role="listbox"
              className="absolute start-0 top-full z-50 mt-2 w-full min-w-[220px] rounded-2xl border border-sky-100 bg-white p-1.5 shadow-search-bar"
            >
              {[{ value: "", label: "Any destination" }, ...destinations].map((d) => {
                const isSelected = internal.destinationSlug === d.value;
                return (
                  <button
                    key={d.value || "__any"}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      update({ destinationSlug: d.value });
                      setDestOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                      isSelected
                        ? "bg-cobalt text-white font-semibold"
                        : "text-ink-primary hover:bg-wash-sky/60 hover:text-ink-heading"
                    )}
                  >
                    <span className="truncate">{d.label}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-sun shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 items-center gap-3 px-4 py-3.5 border-t md:border-t-0 md:border-e md:border-slate-200/80">
        <CalendarDays className="h-4 w-4 shrink-0 text-cobalt" aria-hidden />
        <div className="flex-1">
          <label htmlFor="search-date" className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Departure Date
          </label>
          <input
            id="search-date"
            type="date"
            value={internal.departureDate}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) => update({ departureDate: e.target.value })}
            className="w-full bg-transparent text-sm font-medium text-ink-heading focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-1 items-center gap-3 px-4 py-3.5 border-t md:border-t-0">
        <Users className="h-4 w-4 shrink-0 text-cobalt" aria-hidden />
        <div className="flex-1">
          <label htmlFor="search-travelers" className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Travelers
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Decrease traveler count"
              onClick={() => update({ travelerCount: Math.max(1, internal.travelerCount - 1) })}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-200 text-ink-heading transition-colors hover:border-cobalt disabled:opacity-40 cursor-pointer"
              disabled={internal.travelerCount <= 1}
            >
              −
            </button>
            <span
              id="search-travelers"
              aria-live="polite"
              className="min-w-[2ch] text-center text-sm font-semibold text-ink-heading"
            >
              {internal.travelerCount}
            </span>
            <button
              type="button"
              aria-label="Increase traveler count"
              onClick={() => update({ travelerCount: Math.min(20, internal.travelerCount + 1) })}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-200 text-ink-heading transition-colors hover:border-cobalt disabled:opacity-40 cursor-pointer"
              disabled={internal.travelerCount >= 20}
            >
              +
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSearch}
        aria-label="Search packages"
        className="flex shrink-0 items-center justify-center gap-2 rounded-b-xl md:rounded-b-none md:rounded-e-xl bg-sun hover:bg-sun-hover px-8 py-4 md:py-0 font-bold text-sm text-brand-950 transition-colors cursor-pointer"
      >
        <Search className="h-4 w-4" />
        <span>Search</span>
      </button>
    </div>
  );
}
