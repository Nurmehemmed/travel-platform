"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Users, Star, Heart, Shield, Bookmark, Calendar, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { useSiteSettings } from "@/lib/settings-context";
import { getLocalizedTour, GUARANTEED_TOURS_I18N } from "@/lib/tours-i18n";
import { TourCardsSkeleton } from "@/components/Skeletons";
import { CURRENT_BRAND } from "@/lib/brand";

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
  const { formatPrice, formatPriceWithSubtext } = useCurrency();
  const { settings: siteConfig } = useSiteSettings();
  const filteredTours = toursList;
  const setBookingModalTour = onBookTour;
  const gtI18n = GUARANTEED_TOURS_I18N[language] || GUARANTEED_TOURS_I18N.EN;

  return (
    <section id="tours" className="py-16 bg-surface-sky">
      <div className="container-section">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-label mb-2">{t.tours.badge}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
              {t.tours.title}
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "All", label: t.search.filterAll },
              { id: "City", label: t.search.filterCity },
              { id: "Day Trip", label: t.search.filterDayTrip },
              { id: "Overnight", label: t.search.filterOvernight },
              { id: "Adventure", label: t.search.filterAdventure },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer border ${
                  activeFilter === f.id
                    ? "bg-brand-800 text-white border-brand-800"
                    : "bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-800"
                }`}
              >
                {f.label}
              </button>
            ))}

            <button
              onClick={() => setActiveFilter("Saved")}
              className={`flex items-center gap-1.5 rounded-full px-4 sm:px-5 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer select-none border ${
                activeFilter === "Saved"
                  ? "bg-brand-800 text-white border-brand-800"
                  : "bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-800"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                  activeFilter === "Saved"
                    ? "fill-accent-500 text-accent-500"
                    : savedTourIds.length > 0
                    ? "fill-red-500 text-red-500"
                    : "text-slate-400"
                }`}
              />
              <span>{t.nav.saved}</span>
              <span
                className={`ms-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold transition-colors duration-150 ${
                  activeFilter === "Saved"
                    ? "bg-white/20 text-white"
                    : savedTourIds.length > 0
                    ? "bg-amber-100 text-amber-900"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {savedTourIds.length}
              </span>
            </button>
          </div>
        </div>

        {toursLoading ? (
          <TourCardsSkeleton count={6} />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTours.length > 0 ? (
              filteredTours.map((tour) => {
                const localizedTour = getLocalizedTour(tour, language);
                const tourTitle = localizedTour.title;
                const tourDesc = localizedTour.desc;
                const tourDuration = localizedTour.duration;
                const tourGroupSize = localizedTour.groupSize;
                const tourBadge = localizedTour.badge;
                const tourTags = localizedTour.tags;

                return (
                  <div
                    key={tour.id}
                    className="group rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-200 h-full flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 shrink-0">
                      <Image
                        src={tour.image || "/images/baku-old-city.jpg"}
                        alt={tourTitle}
                        fill
                        sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 420px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-3 start-3 flex flex-col gap-1.5 items-start z-10 pointer-events-none">
                        {tourBadge && (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              tour.badgeColor?.includes("text-") ? "" : "text-white"
                            } ${tour.badgeColor}`}
                          >
                            {tourBadge}
                          </span>
                        )}
                        <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold bg-emerald-700/95 text-white flex items-center gap-1">
                          <Shield className="h-2.5 w-2.5" />
                          <span>{gtI18n.allGuaranteedTag}</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => toggleSaveTour(tour.id, e)}
                        aria-label={savedTourIds.includes(tour.id) ? "Remove from saved tours" : "Save this tour"}
                        title={savedTourIds.includes(tour.id) ? "Remove from saved tours" : "Save this tour"}
                        className={`absolute top-3 end-3 z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-150 shadow-sm cursor-pointer ${
                          savedTourIds.includes(tour.id)
                            ? "bg-white text-accent-500"
                            : "bg-brand-900/75 text-white hover:bg-brand-900"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            savedTourIds.includes(tour.id) ? "fill-accent-500" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex flex-wrap gap-1">
                          {tourTags?.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1 text-xs font-semibold text-slate-700 shrink-0">
                          <Star className="h-3.5 w-3.5 fill-accent-500 text-accent-500" />
                          <span>{tour.rating}</span>
                          <span className="text-slate-400">({tour.reviews})</span>
                        </div>
                      </div>

                      <Link href={`/tours/${tour.slug || "baku-old-city-walking-tour"}`}>
                        <h3 className="font-display text-lg font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-brand-600 transition-colors hover:underline">
                          {tourTitle}
                        </h3>
                      </Link>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3 line-clamp-2 min-h-[2.5rem]">
                        {tourDesc}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-slate-400" /> {tourDuration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-slate-400" /> {tourGroupSize}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 my-1 border-y border-slate-100 text-[11px] text-slate-600">
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          Free 24h cancellation
                        </span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span>Hotel pickup included</span>
                      </div>

                      <div className="flex flex-col gap-2.5 pt-3 mt-auto">
                        <div className="flex items-baseline justify-between">
                          <div>
                            {tour.originalPrice && (
                              <span className="text-xs text-slate-400 line-through me-1.5">
                                {formatPrice(tour.originalPrice)}
                              </span>
                            )}
                            <span className="text-lg font-black text-slate-900">
                              {formatPrice(tour.price)}
                            </span>
                            <span className="text-[11px] text-slate-500"> / {t.tours.groupSize}</span>
                          </div>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {formatPriceWithSubtext(tour.price).secondary}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setBookingModalTour({ id: tour.slug || tour.id, title: tourTitle, price: tour.price });
                            }}
                            aria-label={`Reserve date for ${tourTitle} (${formatPrice(tour.price)})`}
                            className="w-full rounded-xl py-2.5 px-2 text-xs font-bold transition-colors duration-150 border border-accent-400 bg-accent-50 text-brand-900 hover:bg-accent-100 text-center cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Calendar className="h-3.5 w-3.5 shrink-0" />
                            <span>Check Dates</span>
                          </button>
                          <a
                            href={`https://wa.me/${siteConfig.contact.whatsappClean}?text=${encodeURIComponent(
                              `Hello ${CURRENT_BRAND.name}! I would like to book the "${tourTitle}" tour (${formatPrice(tour.price)} / $${tour.price} USD).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Book ${tourTitle} tour on WhatsApp (${formatPrice(tour.price)})`}
                            className="w-full rounded-xl py-2.5 px-2 text-xs font-bold text-white bg-brand-800 hover:bg-brand-700 transition-colors duration-150 text-center cursor-pointer flex items-center justify-center gap-1"
                          >
                            <span>{t.tours.bookNow}</span>
                          </a>
                        </div>
                        <p className="text-[10px] text-center text-slate-400 font-medium">
                          No prepayment required · Pay on tour day or deposit online
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-16 px-6 text-center bg-white rounded-2xl border border-slate-200 max-w-md mx-auto shadow-card">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 mb-4">
                  <Bookmark className="h-7 w-7 text-accent-500" />
                </div>
                <p className="font-display text-xl font-bold text-slate-900 mb-2">
                  {activeFilter === "Saved" ? t.nav.saved : t.search.noToursFound}
                </p>
                <p className="text-sm text-slate-500 mb-6">
                  {activeFilter === "Saved"
                    ? "You haven't bookmarked any tours yet. Click the bookmark icon on any tour to save it."
                    : t.search.noToursFound}
                </p>
                <button
                  onClick={() => {
                    setActiveFilter("All");
                    setSearchQuery?.("");
                  }}
                  className="rounded-full bg-brand-800 hover:bg-brand-700 px-6 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  {t.search.resetFilters}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
