/**
 * @file brand.ts
 * @description Centralized brand identity configuration.
 * Allows effortless testing and switching of the platform's brand identity
 * (e.g. Azetravel24 vs HiBaku vs Bakuya vs AddmeTour) with 100% clean reversibility.
 */

export type BrandKey = "azetravel24" | "hibaku" | "bakuya" | "addmetour";

export interface BrandConfig {
  brandKey: BrandKey;
  name: string;
  brandMark: string;
  subMark: string;
  tagline: string;
  legalName: string;
  /** Primary public-facing domain (without protocol or trailing slash) */
  domain: string;
  /** Default support/contact email address */
  supportEmail: string;
  logo: {
    full: string;
    emblem: string;
    favicon: string;
    alt: string;
  };
}

/**
 * Brand Switcher:
 * - "azetravel24" -> Azetravel24 ("Azetravel24.com — Discover More · 25+ Years of Travel Experience")
 * - "hibaku"      -> HiBaku ("Hi, Baku! Discover Azerbaijan")
 * - "bakuya"      -> Bakuya ("Bakuya — Discover Azerbaijan")
 * - "addmetour"   -> AddmeTour (Original brand identity)
 */
export const ACTIVE_BRAND: BrandKey = "azetravel24";

export const BRANDS: Record<BrandKey, BrandConfig> = {
  azetravel24: {
    brandKey: "azetravel24",
    name: "Azetravel24",
    brandMark: "Azetravel24.com",
    subMark: "25+ YEARS OF TRAVEL EXPERIENCE",
    tagline: "Discover More · 25+ Years of Travel Experience",
    legalName: "Azetravel24 Travel Services LLC",
    domain: "azetravel24.com",
    supportEmail: "info@azetravel24.com",
    logo: {
      full: "/images/azetravel24-logo.jpg",
      emblem: "/images/azetravel24-emblem.png",
      favicon: "/images/azetravel24-favicon.png",
      alt: "Azetravel24.com — Discover More · 25+ Years of Travel Experience",
    },
  },
  hibaku: {
    brandKey: "hibaku",
    name: "HiBaku",
    brandMark: "HIBAKU",
    subMark: "DISCOVER AZERBAIJAN",
    tagline: "Hi, Baku! More Than a Destination",
    legalName: "HiBaku Travel Services LLC",
    domain: "hibaku.az",
    supportEmail: "info@hibaku.az",
    logo: {
      full: "/images/bakuya-logo.png",
      emblem: "/images/bakuya-emblem.png",
      favicon: "/images/bakuya-favicon.png",
      alt: "HiBaku — Discover Azerbaijan",
    },
  },
  bakuya: {
    brandKey: "bakuya",
    name: "Bakuya",
    brandMark: "BAKUYA",
    subMark: "DISCOVER AZERBAIJAN",
    tagline: "More Than a Destination",
    legalName: "Bakuya Travel Services LLC",
    domain: "azetravel24.com",
    supportEmail: "info@azetravel24.com",
    logo: {
      full: "/images/bakuya-logo.png",
      emblem: "/images/bakuya-emblem.png",
      favicon: "/images/bakuya-favicon.png",
      alt: "Bakuya — Discover Azerbaijan",
    },
  },
  addmetour: {
    brandKey: "addmetour",
    name: "AddmeTour",
    brandMark: "addmetour",
    subMark: "Baku & Azerbaijan",
    tagline: "Private Local Tours & VIP Travel",
    legalName: "AddmeTour Travel Services LLC",
    domain: "addmetour.com",
    supportEmail: "info@addmetour.com",
    logo: {
      full: "/images/bakuya-logo.png",
      emblem: "/images/bakuya-emblem.png",
      favicon: "/favicon.ico",
      alt: "AddmeTour — Discover Azerbaijan",
    },
  },
};

export const CURRENT_BRAND: BrandConfig = BRANDS[ACTIVE_BRAND];
