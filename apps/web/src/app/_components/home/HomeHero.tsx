"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LOCALIZED_SLIDES } from "@/lib/tours-i18n";
import { HERO_SLIDES } from "./data";

interface HomeHeroProps {
  currentSlide: number;
  setCurrentSlide: React.Dispatch<React.SetStateAction<number>>;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  setActiveFilter?: (f: string) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  currentSlide,
  setCurrentSlide,
  searchQuery,
  setSearchQuery,
  setActiveFilter,
}) => {
  const [mounted] = React.useState(true);
  const { language, t } = useLanguage();

  return (
    <section className="relative h-[88vh] min-h-[560px] overflow-hidden group bg-slate-950">
      <div className="absolute inset-0 z-0 bg-slate-950 overflow-hidden">
        {HERO_SLIDES.map((slide, index) => {
          if (index !== 0 && !mounted) return null;
          return (
            <div
              key={slide.title}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out will-change-[opacity] ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="100vw"
                quality={75}
                className={`object-cover object-center transition-opacity duration-700 ${
                  index === currentSlide ? "animate-ken-burns" : "scale-100"
                }`}
                priority={index === 0}
                loading={index === 0 ? "eager" : "lazy"}
                {...(index === 0 ? { fetchPriority: "high" as const, unoptimized: true } : {})}
              />
            </div>
          );
        })}
      </div>

      {/* Permanent overlays kept outside fading slides to prevent crossfade flash */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-slate-950/35 z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="h-[460px] w-full max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,18,37,0.68)_0%,rgba(6,18,37,0.32)_55%,transparent_80%)]" />
      </div>

      {(() => {
        const localizedSlides = LOCALIZED_SLIDES[language] || LOCALIZED_SLIDES.EN;
        const currentSlideData = localizedSlides[currentSlide] || localizedSlides[0]!;
        return (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10 pointer-events-none">
            <div className="pointer-events-auto">
              <span className="inline-block rounded-full border border-accent-500/70 bg-brand-900/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-400 mb-4 sm:mb-6">
                {currentSlide === 0 ? t.hero.badge : currentSlideData.badge}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-4xl pointer-events-auto drop-shadow-md break-words hyphens-auto">
              {currentSlide === 0 ? (
                <>
                  {t.hero.titlePart1} <span className="text-accent-400">{t.hero.titlePart2}</span>
                </>
              ) : (
                currentSlideData.title
              )}
            </h1>

            <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base md:text-lg text-white/90 pointer-events-auto leading-relaxed drop-shadow-sm">
              {currentSlide === 0 ? t.hero.subtitle : currentSlideData.subtitle}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-4 pointer-events-auto">
              <Link
                href="#tours"
                className="rounded-full bg-accent-500 hover:bg-accent-400 text-brand-900 px-8 py-3.5 font-semibold text-sm transition-colors duration-200 shadow-md whitespace-nowrap"
              >
                {t.hero.ctaBook}
              </Link>
              <Link
                href="/transfer"
                className="rounded-full border border-white/30 bg-brand-900/80 hover:bg-brand-800 px-8 py-3.5 font-semibold text-sm text-white transition-colors duration-200 whitespace-nowrap"
              >
                {t.nav.transfer}
              </Link>
            </div>

            <div className="w-full max-w-xl mt-6 sm:mt-7 pointer-events-auto">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("tours");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative flex items-center bg-white p-1.5 rounded-full shadow-lg border border-slate-200/80 focus-within:ring-2 focus-within:ring-accent-400 transition-shadow duration-200"
              >
                <div className="flex items-center ps-3.5 text-slate-400">
                  <Search className="h-4 w-4 text-accent-600 shrink-0" />
                </div>
                <input
                  type="text"
                  value={searchQuery || ""}
                  onChange={(e) => setSearchQuery?.(e.target.value)}
                  placeholder={language === "AZ" ? "Haraya getmək istəyirsiniz? (Bakı, Qobustan, Şəki...)" : language === "RU" ? "Куда хотите поехать? (Баку, Гобустан, Шеки...)" : "Where to in Azerbaijan? (Baku, Gobustan, Sheki...)"}
                  className="w-full bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full px-5 py-2 bg-brand-800 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm transition-colors duration-200 shrink-0 cursor-pointer"
                >
                  {language === "AZ" ? "Axtar" : language === "RU" ? "Найти" : "Search"}
                </button>
              </form>

              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-3 text-xs">
                <span className="text-white/80 text-[11px] font-semibold hidden sm:inline-block">
                  {language === "AZ" ? "Populyar:" : language === "RU" ? "Популярно:" : "Popular:"}
                </span>
                {[
                  { label: "Baku Old City", query: "Baku", filter: "City" },
                  { label: "Gobustan Volcanoes", query: "Gobustan", filter: "Day Trip" },
                  { label: "Shahdag & Gabala", query: "Shahdag", filter: "Adventure" },
                  { label: "Sheki Silk Road", query: "Sheki", filter: "Overnight" },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setSearchQuery?.(chip.query);
                      setActiveFilter?.(chip.filter);
                      const el = document.getElementById("tours");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full px-3 py-1 bg-brand-900/75 hover:bg-brand-800 text-white border border-white/20 transition-colors duration-150 text-[11px] sm:text-xs font-semibold cursor-pointer"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      <button
        type="button"
        onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
        aria-label="Previous slide"
        className="absolute start-4 sm:start-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-brand-900/70 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-brand-900 cursor-pointer shadow-md"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 rtl:rotate-180" />
      </button>
      <button
        type="button"
        onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
        aria-label="Next slide"
        className="absolute end-4 sm:end-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-brand-900/70 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-brand-900 cursor-pointer shadow-md"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 rtl:rotate-180" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-1 z-20 bg-brand-900/75 px-3 py-1.5 rounded-full border border-white/15">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrentSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className="flex items-center justify-center p-2 cursor-pointer rounded-full"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                i === currentSlide ? "w-8 bg-accent-500" : "w-2 bg-white/45"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};
