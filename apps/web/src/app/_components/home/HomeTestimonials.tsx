"use client";

import React from "react";
import { Star, BadgeCheck, Award } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";
import { LOCALIZED_TESTIMONIALS } from "@/lib/tours-i18n";
import { TESTIMONIALS } from "./data";

export const HomeTestimonials: React.FC = () => {
  const { language, t } = useLanguage();
  const { settings: siteConfig } = useSiteSettings();
  const ratingValue = siteConfig.marketing.tripadvisorRating || "4.9";

  return (
    <section id="reviews" className="py-20 bg-surface-sky">
      <div className="container-section">
        <div className="text-center mb-10">
          <p className="section-label mb-2">{t.reviews.badge}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
            {t.reviews.title}
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            {t.reviews.subtitle}
          </p>
        </div>

        <div className="mx-auto max-w-3xl mb-10 rounded-2xl bg-white shadow-card border border-slate-200/80 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="text-5xl font-black text-brand-900 leading-none">{ratingValue}</div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-accent-500 text-accent-500" />
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-1">{t.reviews.ratingText}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2">
                <Award className="h-4 w-4 text-emerald-700 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-emerald-800">TripAdvisor</div>
                  <div className="text-[10px] text-slate-500">Travelers&apos; Choice</div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2">
                <Star className="h-4 w-4 fill-sky-600 text-sky-600 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-sky-800">Google Reviews</div>
                  <div className="text-[10px] text-slate-500">{ratingValue} / 5.0</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => {
            const localizedReview = LOCALIZED_TESTIMONIALS[language]?.[idx] || item;
            const quote = localizedReview.quote || item.quote;
            const subtitle = localizedReview.subtitle || item.subtitle;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/80 p-6 shadow-card transition-shadow duration-200 hover:shadow-card-hover"
              >
                <div>
                  <div className="flex items-center gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-accent-500 text-accent-500" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-800 text-xs font-bold text-white">
                      {item.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 leading-tight truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-tight truncate">
                        {subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 shrink-0 ms-2">
                    <BadgeCheck className="h-3.5 w-3.5" /> {language === "AR" ? "موثق" : "Verified"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
