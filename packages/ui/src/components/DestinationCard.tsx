/**
 * DestinationCard
 *
 * Clean, open destination card with title above unobstructed photography,
 * matching the airy sunlit editorial design system.
 */

import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { cn } from "../lib/cn";

export interface DestinationCardProps {
  slug: string;
  name: string;
  country: string;
  heroImageUrl: string;
  packageCount: number;
  heightClassName?: string;
  className?: string;
}

export function DestinationCard({
  slug,
  name,
  country,
  heroImageUrl,
  packageCount,
  heightClassName = "h-64",
  className,
}: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${slug}`}
      className={cn("group block", className)}
      aria-label={`Explore ${name}, ${country} — ${packageCount} packages`}
    >
      <div className="mb-2.5 flex items-baseline justify-between gap-2">
        <h3 className="font-sans text-base font-semibold text-ink-heading group-hover:text-cobalt transition-colors truncate">
          {name}
        </h3>
        <span className="inline-flex items-center gap-1 text-xs text-ink-muted shrink-0">
          <MapPin className="h-3 w-3 text-cobalt" />
          {country}
        </span>
      </div>

      <div
        className={cn(
          "relative overflow-hidden rounded-2xl bg-wash-input shadow-soft-card transition-shadow duration-300 group-hover:shadow-search-bar",
          heightClassName
        )}
      >
        <Image
          src={heroImageUrl}
          alt={`${name}, ${country}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <p className="mt-2.5 text-xs font-medium text-cobalt-bright group-hover:text-cobalt transition-colors">
        {packageCount} {packageCount === 1 ? "experience" : "experiences"} →
      </p>
    </Link>
  );
}
