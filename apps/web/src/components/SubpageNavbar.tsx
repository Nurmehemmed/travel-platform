"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LanguageSelector } from "@/components/LanguageSelector";
import { CurrencySelector } from "@/components/CurrencySelector";
import { BrandLogo } from "@/components/BrandLogo";
import { CURRENT_BRAND } from "@/lib/brand";

interface SubpageNavbarProps {
  backHref?: string;
  backLabel?: string;
  badge?: string;
  showCurrency?: boolean;
  rightSlot?: React.ReactNode;
  centerNav?: React.ReactNode;
  className?: string;
}

export const SubpageNavbar: React.FC<SubpageNavbarProps> = ({
  backHref = "/",
  backLabel,
  badge,
  showCurrency = true,
  rightSlot,
  centerNav,
  className = "",
}) => {
  const { language, isRtl } = useLanguage();

  const defaultBack =
    language === "AZ"
      ? "Ana səhifə"
      : language === "RU"
      ? "На главную"
      : language === "FR"
      ? "Accueil"
      : language === "AR"
      ? "الرئيسية"
      : language === "DE"
      ? "Startseite"
      : "Home";

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-2xs print:hidden ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-3 sm:px-6 lg:px-8 flex h-16 sm:h-18 items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={`${CURRENT_BRAND.name} — Home`}
          >
            <BrandLogo variant="dark" showTagline={false} />
          </Link>
          {badge && (
            <span className="hidden md:inline-block rounded-full bg-wash-sky px-3 py-1 text-[11px] font-semibold text-cobalt whitespace-nowrap">
              {badge}
            </span>
          )}
        </div>

        {centerNav && <div className="hidden lg:flex items-center gap-7">{centerNav}</div>}

        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          <LanguageSelector variant="light" />
          {showCurrency && <CurrencySelector variant="light" />}
          {rightSlot}
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-cobalt/40 hover:text-cobalt p-1.5 sm:px-3 sm:py-1.5 text-xs font-medium text-ink-primary transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
            <span className="hidden sm:inline">{backLabel || defaultBack}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default SubpageNavbar;
