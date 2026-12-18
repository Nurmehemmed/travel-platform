/**
 * HeroSearchFilter
 *
 * Clean, airy floating search strip with soft ice-blue input wells
 * and a high-contrast golden-sun Search button.
 */

"use client";

import { useState } from "react";
import { MapPin, CalendarDays, Users, Search } from "lucide-react";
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
        "flex flex-col md:flex-row items-stretch rounded-xl bg-wash-input border border-sky-100/80 overflow-hidden shadow-search-bar",
        className
      )}
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-1 items-center gap-3 px-4 py-3.5 md:border-e md:border-slate-200/80">
        <MapPin className="h-4 w-4 shrink-0 text-cobalt" aria-hidden />
        <div className="flex-1">
          <label htmlFor="search-destination" className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
            Destination
          </label>
          <select
            id="search-destination"
            value={internal.destinationSlug}
            onChange={(e) => update({ destinationSlug: e.target.value })}
            className="w-full bg-transparent text-sm font-medium text-ink-heading focus:outline-none"
          >
            <option value="">Any destination</option>
            {destinations.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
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
        className="flex shrink-0 items-center justify-center gap-2 bg-sun hover:bg-sun-hover px-8 py-4 md:py-0 font-bold text-sm text-brand-950 transition-colors cursor-pointer"
      >
        <Search className="h-4 w-4" />
        <span>Search</span>
      </button>
    </div>
  );
}
