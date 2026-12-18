/**
 * PackageCard
 *
 * Clean, uncluttered tour package card with unobstructed photography
 * and restrained metadata (title, duration, price, and single save control).
 */

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Heart } from "lucide-react";
import { cn } from "../lib/cn";

export interface PackageCardProps {
  id: string;
  slug: string;
  title: string;
  destinationName: string;
  destinationCountry: string;
  coverImageUrl: string;
  durationDays: number;
  durationNights: number;
  ratingAvg: number;
  reviewCount: number;
  basePrice: number;
  promoPrice?: number | null;
  inclusions?: string[];
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
  className?: string;
}

export function PackageCard({
  id,
  slug,
  title,
  destinationName,
  destinationCountry,
  coverImageUrl,
  durationDays,
  basePrice,
  promoPrice,
  isSaved = false,
  onToggleSave,
  className,
}: PackageCardProps) {
  const displayPrice = promoPrice ?? basePrice;
  const hasDiscount = promoPrice !== null && promoPrice !== undefined;

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft-card transition-shadow duration-300 hover:shadow-search-bar",
        className
      )}
    >
      <Link href={`/packages/${slug}`} className="relative block aspect-[16/10] shrink-0 overflow-hidden bg-wash-input">
        <Image
          src={coverImageUrl}
          alt={`${title} cover`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <button
          type="button"
          aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
          onClick={(e) => {
            e.preventDefault();
            onToggleSave?.(id);
          }}
          className={cn(
            "absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-colors cursor-pointer",
            isSaved
              ? "bg-white text-coral shadow-sm"
              : "bg-white/80 text-ink-heading hover:bg-white"
          )}
        >
          <Heart className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
        </button>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3 w-3 text-cobalt shrink-0" />
            {destinationName}, {destinationCountry}
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Clock className="h-3 w-3" />
            {durationDays}d
          </span>
        </div>

        <Link href={`/packages/${slug}`}>
          <h3 className="line-clamp-1 font-sans text-base font-semibold text-ink-heading transition-colors group-hover:text-cobalt">
            {title}
          </h3>
        </Link>

        <div className="mt-auto flex items-end justify-between pt-3">
          <Link
            href={`/packages/${slug}`}
            className="rounded-lg bg-cobalt-bright hover:bg-cobalt px-4 py-2 text-xs font-medium text-white transition-colors"
          >
            Reserve
          </Link>

          <div className="text-end leading-tight">
            {hasDiscount && (
              <p className="text-xs text-ink-muted line-through">${basePrice.toLocaleString()}</p>
            )}
            <p className="font-sans text-lg font-bold text-ink-heading">
              ${displayPrice.toLocaleString()}
              <span className="text-[11px] font-normal text-ink-muted"> / person</span>
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
