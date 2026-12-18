"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Bookmark, Clock } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { getLocalizedTour } from "@/lib/tours-i18n";
import { TourCardsSkeleton } from "@/components/Skeletons";

interface HomePopularToursProps {
  toursList: any[];
  toursLoading: boolean;
  savedTourIds: string[];
  toggleSaveTour: (id: string, e?: React.MouseEvent) => void;
  activeFilter: string;
  setActiveFilter: (f: string) => void;
  onBookTour: (tour: { id: string; title: string; price: number }) => void;
  setSearchQuery?: (q: string) => void;
}

export const HomePopularTours: React.FC<HomePopularToursProps> = ({
  toursList,
  toursLoading,
  savedTourIds,
  toggleSaveTour,
  activeFilter,
  setActiveFilter,
  onBookTour,
  setSearchQuery,
}) => {
  const { language, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const [showAll, setShowAll] = useState(false);

  const isFiltered = activeFilter !== "All";
  const visibleTours =
    showAll || isFiltered || toursList.length <= 4 ? toursList : toursList.slice(0, 4);

  const sectionHeading =
    language === "AZ"
      ? "ƏN ÇOX SEÇİLƏN TURLAR"
      : language === "RU"
      ? "ПОПУЛЯРНЫЕ ТУРЫ"
      : language === "FR"
      ? "CIRCUITS POPULAIRES"
      : language === "AR"
      ? "أشهر الجولات السياحية"
      : language === "DE"
      ? "BELIEBTE TOUREN"
      : "MOST VISITED EXPERIENCES";

  const sectionSubtitle =
    language === "AZ"
      ? "Azərbaycanın ən sevilən marşrutları — rahat planlama və şəffaf qiymətlərlə."
      : language === "RU"
      ? "Лучшие маршруты по Азербайджану с прозрачными ценами и местными гидами."
      : language === "AR"
      ? "أفضل المسارات المختارة في أذربيجان بأسعار شفافة ومرشدين محليين."
      : "Curated small-group and private routes across Baku and the Caucasus.";

  const detailCta =
    language === "AZ"
      ? "Ətraflı"
      : language === "RU"
      ? "Подробнее"
      : language === "FR"
      ? "Détails"
      : language === "AR"
      ? "التفاصيل"
      : language === "DE"
      ? "Details"
      : "Explore";

  const reserveCta =
    language === "AZ"
      ? "Rezerv et"
      : language === "RU"
      ? "Бронь"
      : language === "AR"
      ? "احجز"
      : "Reserve";

  return (
    <section id="tours" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Calm Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-ink-heading uppercase">
            {sectionHeading}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
            {sectionSubtitle}
          </p>
        </div>

        {/* Quiet Minimal Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: "All", label: t.search.filterAll },
            { id: "City", label: t.search.filterCity },
            { id: "Day Trip", label: t.search.filterDayTrip },
            { id: "Overnight", label: t.search.filterOvernight },
            { id: "Adventure", label: t.search.filterAdventure },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveFilter(f.id)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                activeFilter === f.id
                  ? "bg-cobalt text-white"
                  : "bg-wash-input text-ink-primary hover:bg-wash-sky hover:text-cobalt"
              }`}
            >
              {f.label}
            </button>
          ))}

          {savedTourIds.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveFilter(activeFilter === "Saved" ? "All" : "Saved")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                activeFilter === "Saved"
                  ? "bg-cobalt text-white"
                  : "bg-wash-input text-ink-primary hover:bg-wash-sky"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  activeFilter === "Saved" ? "fill-sun text-sun" : "fill-coral text-coral"
                }`}
              />
              <span>
                {t.nav.saved} ({savedTourIds.length})
              </span>
            </button>
          )}
        </div>

        {/* Staggered 4-Column Portrait Grid */}
        {toursLoading ? (
          <TourCardsSkeleton count={4} />
        ) : visibleTours.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-6 items-start">
              {visibleTours.map((tour, idx) => {
                const localizedTour = getLocalizedTour(tour, language);
                const tourTitle = localizedTour.title;
                const tourDuration = localizedTour.duration;
                const isSaved = savedTourIds.includes(tour.id);
                const isStaggered = idx % 2 === 1;

                return (
                  <article
                    key={tour.id}
                    className={`group flex flex-col ${isStaggered ? "lg:mt-14" : ""}`}
                  >
                    {/* Tall Unobstructed Portrait Image */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-wash-input shadow-soft-card">
                      <Link
                        href={`/tours/${tour.slug || "baku-old-city-walking-tour"}`}
                        className="block h-full w-full"
                      >
                        <Image
                          src={tour.image || "/images/baku-old-city.jpg"}
                          alt={tourTitle}
                          fill
                          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 270px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-900/55 via-brand-900/15 to-transparent"
                        />
                      </Link>

                      <button
                        type="button"
                        onClick={(e) => toggleSaveTour(tour.id, e)}
                        aria-label={isSaved ? "Remove from saved tours" : "Save this tour"}
                        className={`absolute top-3.5 end-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-all duration-150 cursor-pointer ${
                          isSaved
                            ? "bg-white text-coral shadow-sm"
                            : "bg-white/75 text-ink-heading opacity-85 group-hover:opacity-100 hover:bg-white"
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isSaved ? "fill-coral" : ""}`} />
                      </button>

                      {/* Clean subtle category & duration pinned lightly at image foot */}
                      <div className="pointer-events-none absolute bottom-3.5 inset-x-4 flex items-center justify-between text-white/95 text-xs font-medium">
                        <span className="truncate">
                          {tour.category === "City"
                            ? t.search.filterCity
                            : tour.category === "Day Trip"
                            ? t.search.filterDayTrip
                            : tour.category === "Overnight"
                            ? t.search.filterOvernight
                            : tour.category === "Adventure"
                            ? t.search.filterAdventure
                            : tour.category}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Clock className="h-3 w-3 opacity-85" />
                          {tourDuration}
                        </span>
                      </div>
                    </div>

                    {/* Borderless Metadata Directly on White Canvas (4 Data Points Max) */}
                    <div className="pt-4 flex flex-col">
                      <Link
                        href={`/tours/${tour.slug || "baku-old-city-walking-tour"}`}
                        className="font-sans text-base font-semibold text-ink-heading group-hover:text-cobalt transition-colors line-clamp-1"
                      >
                        {tourTitle}
                      </Link>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex flex-col leading-tight">
                          <span className="text-lg font-bold text-ink-heading">
                            {formatPrice(tour.price)}
                          </span>
                          <span className="text-[11px] text-ink-muted">
                            / {t.tours.groupSize}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onBookTour({
                                id: tour.slug || tour.id,
                                title: tourTitle,
                                price: tour.price,
                              })
                            }
                            aria-label={`Reserve ${tourTitle} (${formatPrice(tour.price)})`}
                            className="rounded-lg bg-cobalt-bright hover:bg-cobalt text-white px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer"
                          >
                            {reserveCta}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Quiet Show More / Show Less Control */}
            {!isFiltered && toursList.length > 4 && (
              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center justify-center rounded-xl border border-cobalt/30 hover:border-cobalt bg-white hover:bg-wash-input px-7 py-3 text-sm font-medium text-cobalt transition-colors cursor-pointer"
                >
                  {showAll
                    ? language === "AZ"
                      ? "Daha az göstər"
                      : language === "RU"
                      ? "Свернуть список"
                      : language === "AR"
                      ? "عرض أقل"
                      : "Show Fewer Tours"
                    : `${detailCta} (${toursList.length})`}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-14 px-6 text-center bg-wash-input rounded-2xl max-w-md mx-auto">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white mb-4 shadow-sm">
              <Bookmark className="h-5 w-5 text-cobalt" />
            </div>
            <p className="font-sans text-lg font-semibold text-ink-heading mb-2">
              {activeFilter === "Saved" ? t.nav.saved : t.search.noToursFound}
            </p>
            <p className="text-sm text-ink-muted mb-6">
              {activeFilter === "Saved"
                ? "Tap the heart on any tour to save it for later."
                : t.search.noToursFound}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setSearchQuery?.("");
              }}
              className="rounded-xl bg-cobalt hover:bg-cobalt-hover px-6 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              {t.search.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
