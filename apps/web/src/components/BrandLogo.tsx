"use client";

import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { CURRENT_BRAND } from "@/lib/brand";

export interface BrandLogoProps {
  /** 'light' = white ink for dark headers; 'dark' = navy ink for light modal/card surfaces */
  variant?: "header" | "footer" | "full" | "emblem" | "compact" | "light" | "dark";
  className?: string;
  showTagline?: boolean;
}

/** Minimal geometric airplane silhouette matching the Azetravel24 horizontal crosshair mark */
function PlaneGlyph({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 rtl:rotate-180 ${className}`}
    >
      <path d="M22 12l-6.2-2.1L10.5 3H8.4l2.4 6.9H5.6L3.7 7.6H2.2l1.2 4.4-1.2 4.4h1.5l1.9-2.3h5.2L8.4 21h2.1l5.3-6.9L22 12z" />
    </svg>
  );
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant: rawVariant = "header",
  className = "",
  showTagline = true,
}) => {
  const isDarkInk = rawVariant === "dark";
  const variant = rawVariant === "light" ? "header" : rawVariant === "dark" ? "header" : rawVariant;
  const isAzetravel24 = CURRENT_BRAND.brandKey === "azetravel24";
  const isModern = isAzetravel24 || CURRENT_BRAND.brandKey === "bakuya" || CURRENT_BRAND.brandKey === "hibaku";

  // Full Graphic Image Variant (uploaded brand card)
  if (variant === "full") {
    return (
      <div className={`relative flex flex-col items-center ${className}`}>
        <Image
          src={CURRENT_BRAND.logo.full}
          alt={CURRENT_BRAND.logo.alt}
          width={320}
          height={226}
          className="h-auto w-56 sm:w-64 object-contain rounded-2xl shadow-card border border-white/15"
          priority
        />
      </div>
    );
  }

  // Emblem Only Variant (small icons, avatar badges, modals)
  if (variant === "emblem") {
    if (isModern) {
      return (
        <div
          className={`relative h-9 w-9 rounded-xl overflow-hidden bg-brand-800 shadow-sm border border-white/20 flex items-center justify-center shrink-0 ${className}`}
        >
          <Image
            src={CURRENT_BRAND.logo.emblem}
            alt={CURRENT_BRAND.logo.alt}
            width={72}
            height={72}
            className="h-full w-full object-cover"
            priority
          />
        </div>
      );
    }

    return (
      <div className={`flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 shadow-sm shrink-0 ${className}`}>
        <MapPin className="h-4 w-4 text-white" strokeWidth={2.5} />
      </div>
    );
  }

  // Dedicated Azetravel24.com lockup matching the uploaded brand logo + A-mark icon
  if (isAzetravel24) {
    const inkClass = isDarkInk ? "text-brand-800" : "text-white";
    const subInkClass = isDarkInk ? "text-brand-800/80" : "text-white/85";
    const ruleClass = isDarkInk ? "bg-brand-800/35" : "bg-white/45";
    const planeColor = isDarkInk ? "text-brand-800" : "text-white";
    const emblemSrc = isDarkInk
      ? "/images/azetravel24-emblem-navy.png"
      : "/images/azetravel24-emblem-white.png";

    if (variant === "footer") {
      return (
        <div dir="ltr" className={`inline-flex items-center gap-3.5 select-none ${inkClass} ${className}`}>
          <div className="relative h-16 w-[84px] shrink-0 flex items-center justify-center">
            <Image
              src={emblemSrc}
              alt={CURRENT_BRAND.logo.alt}
              width={260}
              height={194}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="inline-flex flex-col">
            <div className="flex items-stretch leading-none">
              <span className="font-body text-2xl sm:text-[26px] font-light tracking-[-0.03em] pe-2.5 pb-1">
                Aze
              </span>
              <span className={`w-px ${ruleClass} shrink-0`} aria-hidden="true" />
              <span className="font-body text-2xl sm:text-[26px] font-extrabold tracking-[-0.04em] ps-2.5 pb-1 flex items-baseline">
                <span>travel24</span>
                <span className="text-[11px] font-bold tracking-normal ms-0.5">.com</span>
              </span>
            </div>

            <div className="flex items-center gap-1 -mt-0.5">
              <div className={`h-px flex-1 ${ruleClass}`} />
              <PlaneGlyph className={`h-3 w-3 ${planeColor}`} />
            </div>

            {showTagline && (
              <div className={`grid grid-cols-[auto_1px_1fr] items-start pt-1.5 text-[8.5px] leading-[1.2] tracking-[0.06em] uppercase ${subInkClass}`}>
                <div className="text-right pe-2.5 font-medium">
                  <div>DISCOVER</div>
                  <div>MORE</div>
                </div>
                <div className={`h-full w-px ${ruleClass}`} aria-hidden="true" />
                <div className="text-left ps-2.5">
                  <div className={`font-bold ${inkClass}`}>25+ YEARS</div>
                  <div>OF TRAVEL</div>
                  <div>EXPERIENCE</div>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Header / compact lockup (fits crisp in h-16 sticky navbars and light modals)
    return (
      <div dir="ltr" className={`inline-flex items-center gap-1.5 sm:gap-2.5 shrink-0 group select-none ${inkClass} ${className}`}>
        <div className="relative h-8 w-10 sm:h-11 sm:w-[58px] shrink-0 flex items-center justify-center">
          <Image
            src={emblemSrc}
            alt={CURRENT_BRAND.logo.alt}
            width={260}
            height={194}
            className="h-full w-full object-contain"
            priority
          />
        </div>

        <div className="inline-flex flex-col">
          <div className="flex items-stretch leading-none">
            <span className="font-body text-[15px] sm:text-[22px] font-light tracking-[-0.03em] pe-1.5 sm:pe-2 pb-0.5">
              Aze
            </span>
            <span className={`w-px ${ruleClass} shrink-0`} aria-hidden="true" />
            <span className={`font-body text-[15px] sm:text-[22px] font-extrabold tracking-[-0.04em] ps-1.5 sm:ps-2 pb-0.5 flex items-baseline transition-colors ${isDarkInk ? "group-hover:text-cobalt" : "group-hover:text-accent-300"}`}>
              <span>travel24</span>
              <span className="text-[8px] sm:text-[9.5px] font-bold tracking-normal ms-0.5 opacity-90">.com</span>
            </span>
          </div>

          <div className="flex items-center gap-1">
            <div className={`h-px flex-1 ${ruleClass}`} />
            <PlaneGlyph className={`h-2.5 w-2.5 ${planeColor} transition-transform duration-200 group-hover:translate-x-0.5`} />
          </div>

          {showTagline && (
            <div className={`flex items-center justify-between gap-2 pt-0.5 text-[7.5px] font-semibold tracking-[0.14em] uppercase ${subInkClass} whitespace-nowrap`}>
              <span>DISCOVER MORE</span>
              <span className="opacity-45">·</span>
              <span className="font-bold">25+ YRS</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Helper for legacy wordmarks (hibaku / bakuya / addmetour)
  const renderWordmark = (extraClass: string = "") => {
    if (CURRENT_BRAND.brandKey === "hibaku") {
      return (
        <span className={`font-display font-extrabold ${extraClass}`}>
          <span className="text-accent-400 font-black">HI</span>
          <span className="text-white">BAKU</span>
        </span>
      );
    }
    return <span className={`font-display font-extrabold ${extraClass}`}>{CURRENT_BRAND.brandMark}</span>;
  };

  if (variant === "footer" && isModern) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="relative h-11 w-11 rounded-2xl overflow-hidden bg-white shadow-md border border-white/20 p-0.5 flex items-center justify-center shrink-0">
          <Image src={CURRENT_BRAND.logo.emblem} alt={CURRENT_BRAND.logo.alt} width={88} height={88} className="h-full w-full object-contain" />
        </div>
        <div className="flex flex-col text-start">
          {renderWordmark("text-2xl tracking-[0.08em] leading-none text-white")}
          {showTagline && (
            <span className="text-[9px] font-bold tracking-[0.24em] uppercase text-accent-400 leading-tight mt-1">
              {CURRENT_BRAND.subMark}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (isModern) {
    return (
      <div className={`flex shrink-0 items-center gap-2 sm:gap-2.5 group ${className}`}>
        <div className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-xl overflow-hidden bg-white shadow-sm border border-white/20 p-0.5 flex items-center justify-center shrink-0">
          <Image src={CURRENT_BRAND.logo.emblem} alt={CURRENT_BRAND.logo.alt} width={72} height={72} className="h-full w-full object-contain" priority />
        </div>
        <div className="flex flex-col text-start">
          {renderWordmark(`text-[15px] sm:text-xl tracking-[0.02em] sm:tracking-[0.07em] leading-none ${isDarkInk ? "text-brand-800 group-hover:text-cobalt" : "text-white group-hover:text-accent-300"} transition-colors`)}
          {showTagline && (
            <span className="text-[8px] sm:text-[8.5px] font-bold tracking-[0.22em] uppercase text-accent-400 leading-tight mt-0.5 whitespace-nowrap">
              {CURRENT_BRAND.subMark}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex shrink-0 items-center gap-2 group ${className}`}>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500">
        <MapPin className="h-4 w-4 text-white" strokeWidth={2.5} />
      </div>
      <span className="font-bold text-lg tracking-tight text-accent-500">{CURRENT_BRAND.name}</span>
    </div>
  );
};

export default BrandLogo;
