"use client";

import React from "react";
import { Star } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LOCALIZED_TESTIMONIALS } from "@/lib/tours-i18n";
import { TESTIMONIALS } from "./data";

export const HomeTestimonials: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="reviews" className="py-20 bg-white border-t border-slate-100">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-ink-heading uppercase">
            {t.reviews.title}
          </h2>
          <p className="mt-2.5 text-sm text-ink-muted">{t.reviews.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => {
            const localizedReview = LOCALIZED_TESTIMONIALS[language]?.[idx] || item;
            const quote = localizedReview.quote || item.quote;
            const subtitle = localizedReview.subtitle || item.subtitle;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl bg-wash-input/60 p-7"
              >
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-sun text-sun" />
                    ))}
                  </div>
                  <p className="text-sm text-ink-primary leading-relaxed">
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-200/60">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cobalt text-xs font-semibold text-white">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink-heading leading-tight truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5 leading-tight truncate">
                      {subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
