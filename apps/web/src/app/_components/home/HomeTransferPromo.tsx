"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { useSiteSettings } from "@/lib/settings-context";
import { SERVICE_FLAGS } from "@/lib/service-flags";

interface SpecialOffer {
  id: string;
  countryKey: string;
  title: string;
  duration: string;
  price: number;
  originalPrice: number;
  image: string;
  href: string;
}

export const HomeTransferPromo: React.FC = () => {
  const { language } = useLanguage();
  const { formatPrice } = useCurrency();
  const { settings } = useSiteSettings();
  const [offset, setOffset] = useState(0);
  const waClean = settings?.contact?.whatsappClean || "994551003146";
  const offerHref = (combo: string, title: string) =>
    SERVICE_FLAGS.customItinerary
      ? `/custom-itinerary?combo=${combo}`
      : `https://wa.me/${waClean}?text=${encodeURIComponent(`Hello! I would like to reserve: ${title}`)}`;

  const heading =
    language === "AZ"
      ? "XÜSUSİ TƏKLİFLƏR"
      : language === "RU"
      ? "СПЕЦИАЛЬНЫЕ ПРЕДЛОЖЕНИЯ"
      : language === "FR"
      ? "OFFRES SPÉCIALES"
      : language === "AR"
      ? "عروض خاصة وباقات إقليمية"
      : language === "DE"
      ? "SONDERANGEBOTE"
      : "SPECIAL OFFERS";

  const subtitle =
    language === "AZ"
      ? "Azərbaycanı qonşu ölkələrlə birləşdirən seçilmiş regional səyahət paketləri."
      : language === "RU"
      ? "Комбинированные маршруты по Азербайджану, Грузии, Узбекистану и Турции."
      : language === "AR"
      ? "باقات مختارة تجمع أذربيجان مع جورجيا وأوزبكستان وتركيا بكل سلاسة."
      : "Handpicked multi-country Silk Road and Caucasus packages with private logistics.";

  const reserveLabel =
    language === "AZ"
      ? "Rezerv et"
      : language === "RU"
      ? "Забронировать"
      : language === "FR"
      ? "Réserver"
      : language === "AR"
      ? "احجز الآن"
      : language === "DE"
      ? "Reservieren"
      : "Reserve";

  const perPersonLabel =
    language === "AZ"
      ? "1 nəfərlik"
      : language === "RU"
      ? "за человека"
      : language === "AR"
      ? "للشخص"
      : "per traveler";

  const offers: SpecialOffer[] = [
    {
      id: "georgia",
      countryKey: "georgia",
      title:
        language === "AZ"
          ? "Azərbaycan & Gürcüstan Qafqaz Turu"
          : language === "RU"
          ? "Азербайджан и Грузия: Большой Кавказ"
          : language === "AR"
          ? "أذربيجان وجورجيا: جولة القوقاز"
          : "Azerbaijan & Georgia Caucasus",
      duration:
        language === "AZ"
          ? "6 gün / 5 gecə"
          : language === "RU"
          ? "6 дней / 5 ночей"
          : language === "AR"
          ? "6 أيام / 5 ليالٍ"
          : "6 days / 5 nights",
      price: 490,
      originalPrice: 590,
      image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=900&q=80",
      href: offerHref("georgia", "Azerbaijan & Georgia Caucasus"),
    },
    {
      id: "uzbekistan",
      countryKey: "uzbekistan",
      title:
        language === "AZ"
          ? "Azərbaycan & Özbəkistan İpək Yolu"
          : language === "RU"
          ? "Азербайджан и Узбекистан: Шёлковый путь"
          : language === "AR"
          ? "أذربيجان وأوزبكستان: طريق الحرير"
          : "Azerbaijan & Uzbekistan Silk Road",
      duration:
        language === "AZ"
          ? "7 gün / 6 gecə"
          : language === "RU"
          ? "7 дней / 6 ночей"
          : language === "AR"
          ? "7 أيام / 6 ليالٍ"
          : "7 days / 6 nights",
      price: 690,
      originalPrice: 820,
      image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?w=900&q=80",
      href: offerHref("uzbekistan", "Azerbaijan & Uzbekistan Silk Road"),
    },
    {
      id: "turkey",
      countryKey: "turkey",
      title:
        language === "AZ"
          ? "Bakıdan İstanbula & Kapadokya"
          : language === "RU"
          ? "От Баку до Стамбула и Каппадокии"
          : language === "AR"
          ? "من باكو إلى إسطنبول وكابادوكيا"
          : "Baku, Istanbul & Cappadocia",
      duration:
        language === "AZ"
          ? "8 gün / 7 gecə"
          : language === "RU"
          ? "8 дней / 7 ночей"
          : language === "AR"
          ? "8 أيام / 7 ليالٍ"
          : "8 days / 7 nights",
      price: 790,
      originalPrice: 940,
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=900&q=80",
      href: offerHref("turkey", "Baku, Istanbul & Cappadocia"),
    },
  ];

  const rotatedOffers = offers.map((_, i) => offers[(i + offset) % offers.length]!);

  return (
    <section id="combo-tours" className="py-12 lg:py-20 bg-white overflow-x-clip">
      {/* Mirrored Pale-Lavender Organic Surface Flowing From Start Edge */}
      <div className="mx-auto max-w-[1360px] pe-4 sm:pe-6 lg:pe-12 ps-0">
        <div className="rounded-e-[36px] lg:rounded-e-[56px] bg-wash-mist py-14 sm:py-20 pe-6 sm:pe-10 lg:pe-14 ps-6 sm:ps-10 lg:ps-16">
          <div className="mx-auto max-w-5xl">
            {/* Top Row: Left Heading + Right Circular Carousel Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div className="max-w-lg">
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-ink-heading uppercase">
                  {heading}
                </h2>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                  {subtitle}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setOffset((prev) => (prev - 1 + offers.length) % offers.length)}
                  aria-label="Previous offer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink-heading shadow-soft-card hover:bg-cobalt hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setOffset((prev) => (prev + 1) % offers.length)}
                  aria-label="Next offer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-cobalt text-white shadow-soft-card hover:bg-cobalt-hover transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>

            {/* 3-Column Staggered Elevated White Cards (Center Card Offset Downward) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-start">
              {rotatedOffers.map((offer, idx) => (
                <article
                  key={offer.id}
                  className={`group rounded-2xl bg-white overflow-hidden shadow-soft-card hover:shadow-search-bar transition-shadow duration-200 ${
                    idx === 1 ? "md:mt-12" : ""
                  }`}
                >
                  {/* Unobstructed Landscape Image — Zero Overlays */}
                  <Link href={offer.href} className="block relative aspect-[16/10] w-full overflow-hidden bg-wash-input">
                    <Image
                      src={offer.image}
                      alt={offer.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 330px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-5 sm:p-6">
                    <Link
                      href={offer.href}
                      className="font-sans text-base font-semibold text-ink-heading group-hover:text-cobalt transition-colors line-clamp-1"
                    >
                      {offer.title}
                    </Link>
                    <p className="mt-1 text-xs text-ink-muted">{offer.duration}</p>

                    <div className="mt-5 flex items-end justify-between gap-3">
                      <Link
                        href={offer.href}
                        className="rounded-lg bg-cobalt-bright hover:bg-cobalt text-white px-5 py-2.5 text-xs font-medium transition-colors"
                      >
                        {reserveLabel}
                      </Link>

                      <div className="text-end leading-tight">
                        <span className="block text-xs text-ink-muted line-through">
                          {formatPrice(offer.originalPrice)}
                        </span>
                        <span className="block text-xl font-bold text-ink-heading">
                          {formatPrice(offer.price)}
                        </span>
                        <span className="block text-[10px] text-ink-muted mt-0.5">
                          {perPersonLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
