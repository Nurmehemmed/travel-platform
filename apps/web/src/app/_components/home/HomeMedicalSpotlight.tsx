"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Moon, Users } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";

export const HomeMedicalSpotlight: React.FC = () => {
  const { language } = useLanguage();
  const { formatPrice } = useCurrency();

  const heading =
    language === "AZ"
      ? "MÜALİCƏVİ TURİZM"
      : language === "RU"
      ? "МЕДИЦИНСКИЙ ТУРИЗМ"
      : language === "FR"
      ? "TOURISME MÉDICAL & SPA"
      : language === "AR"
      ? "السياحة العلاجية والاستشفاء"
      : language === "DE"
      ? "MEDIZIN- & WELLNESSTOURISMUS"
      : "MEDICAL & WELLNESS TOURISM";

  const badge =
    language === "AZ"
      ? "20%-ə qədər endirim"
      : language === "RU"
      ? "Скидка до 20%"
      : language === "AR"
      ? "خصم يصل إلى 20%"
      : "Up to 20% seasonal saving";

  const title =
    language === "AZ"
      ? "Naftalan Neft Terapiyası & SPA Kurortu"
      : language === "RU"
      ? "Нафталан: Санаторий и Нефтяная Терапия"
      : language === "AR"
      ? "منتجع نفطالان العلاجي والسبا"
      : "Naftalan Therapeutic Resort & Spa";

  const desc =
    language === "AZ"
      ? "Dünyada unikal olan müalicəvi Naftalan neft vannaları, həkim müayinəsi, rahat otel qonaqlaması və Bakıdan fərdi transfer bir paketdə."
      : language === "RU"
      ? "Уникальные лечебные нафталановые ванны под наблюдением врачей, проживание в 5★ санатории и комфортный трансфер из Баку."
      : language === "AR"
      ? "حمامات نفط نفطالان العلاجية الفريدة تحت إشراف أطباء مختصين مع إقامة فندقية فاخرة وتوصيل خاص من باكو."
      : "Experience Azerbaijan's world-renowned Naftalan therapeutic crude oil baths with doctor supervision, 5-star resort stay, and private Baku transfers.";

  const nightsLabel =
    language === "AZ"
      ? "5 gecə"
      : language === "RU"
      ? "5 ночей"
      : language === "AR"
      ? "5 ليالٍ"
      : "5 nights";

  const guestsLabel =
    language === "AZ"
      ? "1–2 nəfər"
      : language === "RU"
      ? "1–2 гостя"
      : language === "AR"
      ? "1–2 ضيف"
      : "1–2 guests";

  const cta =
    language === "AZ"
      ? "Rezerv et"
      : language === "RU"
      ? "Подробнее"
      : language === "AR"
      ? "استعرض الباقات"
      : "Explore Wellness";

  return (
    <section id="medical" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-ink-heading uppercase">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left: Single-Offer Spotlight Details */}
          <div className="lg:col-span-5 text-start">
            <span className="inline-block rounded-full bg-coral px-4 py-1.5 text-xs font-semibold text-white">
              {badge}
            </span>

            <h3 className="mt-5 font-sans text-2xl sm:text-[28px] font-semibold text-ink-heading leading-snug">
              {title}
            </h3>

            <div className="mt-3 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-sun text-sun" />
              ))}
            </div>

            <p className="mt-4 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
              {desc}
            </p>

            <div className="mt-6 flex items-center gap-6 text-xs sm:text-sm font-medium text-ink-primary">
              <span className="inline-flex items-center gap-2">
                <Moon className="h-4 w-4 text-cobalt" />
                {nightsLabel}
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-cobalt" />
                {guestsLabel}
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-ink-heading">
                {formatPrice(650)}
              </span>
              <span className="text-sm text-ink-muted line-through">
                {formatPrice(780)}
              </span>
            </div>

            <div className="mt-7">
              <Link
                href="/medical"
                className="inline-flex items-center justify-center rounded-xl bg-cobalt-bright hover:bg-cobalt text-white px-8 py-3.5 text-sm font-medium transition-colors shadow-soft-card"
              >
                {cta}
              </Link>
            </div>
          </div>

          {/* Right: Large Rounded Resort Image + Overlapping Circular Therapy Inset */}
          <div className="lg:col-span-7 relative pb-8 sm:pb-10 ps-4 sm:ps-10">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[28px] shadow-search-bar bg-wash-input">
              <Image
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1100&q=80"
                alt="Naftalan wellness resort spa pool"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </div>

            {/* White-ringed circular inset image overlapping bottom-start */}
            <div className="absolute bottom-0 start-0 h-28 w-28 sm:h-40 sm:w-40 overflow-hidden rounded-full ring-8 ring-white shadow-search-bar bg-white">
              <Image
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&q=80"
                alt="Therapeutic spa treatment in Naftalan"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
