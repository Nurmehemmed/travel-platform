"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Car,
  Wifi,
  Compass,
  HeartPulse,
  Briefcase,
} from "lucide-react";
import { useLanguage, LanguageCode } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { SERVICES_HUB_TRANSLATIONS } from "@/lib/i18n/pages/services-hub";
import { TOURS } from "./data";
import { getLocalizedTour } from "@/lib/tours-i18n";
import { SERVICE_FLAGS } from "@/lib/service-flags";

export const HomeServicesHub: React.FC = () => {
  const { language } = useLanguage();
  const { formatPrice } = useCurrency();
  const [viewMode, setViewMode] = useState<"services" | "weekend">("services");

  const tHub =
    SERVICES_HUB_TRANSLATIONS[language as LanguageCode] ||
    SERVICES_HUB_TRANSLATIONS.EN;

  const headingFirst =
    viewMode === "services"
      ? language === "AZ"
        ? "SƏYAHƏT"
        : language === "RU"
        ? "СЕРВИСЫ"
        : language === "AR"
        ? "خدمات"
        : "TRAVEL"
      : language === "AZ"
      ? "HƏFTƏSONU"
      : language === "RU"
      ? "УИКЕНД"
      : language === "AR"
      ? "جولات"
      : "WEEKEND";

  const headingSecond =
    viewMode === "services"
      ? language === "AZ"
        ? "XİDMƏTLƏRİ"
        : language === "RU"
        ? "ПУТЕШЕСТВИЙ"
        : language === "AR"
        ? "السفر"
        : "ESSENTIALS"
      : language === "AZ"
      ? "TURLAR"
      : language === "RU"
      ? "ТУРЫ"
      : language === "AR"
      ? "نهاية الأسبوع"
      : "TOURS";

  const servicesRows = [
    ...(SERVICE_FLAGS.visa
      ? [
          {
            id: "visa",
            href: "/visa",
            title: tHub.services.visa.title,
            subtitle:
              language === "AZ"
                ? "3 saatlıq təcili və ya standart rəsmi ASAN e-Viza"
                : language === "RU"
                ? "Официальная ASAN e-Visa за 3 часа или 3 дня"
                : language === "AR"
                ? "تأشيرة ASAN الرسمية خلال 3 ساعات أو 3 أيام"
                : "Official ASAN e-Visa in 3 hours or 3 days",
            actionLabel: tHub.services.visa.cta,
            icon: FileText,
            tileBg: "bg-emerald-50 text-emerald-600",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.transfer
      ? [
          {
            id: "transfer",
            href: "/transfer",
            title: tHub.services.transfer.title,
            subtitle:
              language === "AZ"
                ? "GYD, GJA və NAJ hava limanlarından 24/7 qarşılama"
                : language === "RU"
                ? "Круглосуточные встречи в аэропортах Баку, Гянджи"
                : language === "AR"
                ? "استقبال خاص 24/7 من مطار باكو وغنجة"
                : "24/7 flight-tracked pickup from GYD, GJA & NAJ",
            actionLabel: `${language === "AZ" ? "Başlayan" : language === "RU" ? "От" : "From"} ${formatPrice(25)}`,
            icon: Car,
            tileBg: "bg-wash-sky text-cobalt",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.esim
      ? [
          {
            id: "esim",
            href: "/esim",
            title: tHub.services.esim.title,
            subtitle:
              language === "AZ"
                ? "Azərbaycan üzrə 4G/5G internet, ani QR aktivasiya"
                : language === "RU"
                ? "Быстрый 4G/5G интернет с мгновенной QR-активацией"
                : language === "AR"
                ? "إنترنت 4G/5G فائق السرعة مع تفعيل QR فوري"
                : "4G/5G tourist data with instant QR activation",
            actionLabel: tHub.services.esim.cta,
            icon: Wifi,
            tileBg: "bg-purple-50 text-purple-600",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.customItinerary
      ? [
          {
            id: "custom",
            href: "/custom-itinerary",
            title: tHub.services.custom.title,
            subtitle:
              language === "AZ"
                ? "Öz tarix və büdcənizə uyğun fərdi marşrut planı"
                : language === "RU"
                ? "Персональный маршрут под ваши даты и темп"
                : language === "AR"
                ? "برنامج خاص مصمم حسب تواريخك وذوقك"
                : "Bespoke private itinerary tailored to your dates",
            actionLabel: tHub.services.custom.cta,
            icon: Compass,
            tileBg: "bg-amber-50 text-sun-warm",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.medical
      ? [
          {
            id: "medical",
            href: "/medical",
            title: tHub.services.medical.title,
            subtitle:
              language === "AZ"
                ? "Naftalan neft vannaları və sanatoriya paketləri"
                : language === "RU"
                ? "Санатории Нафталана и оздоровительные программы"
                : language === "AR"
                ? "مصحات نفطالان وبرامج الاستشفاء المتكاملة"
                : "Naftalan crude oil baths & 5-star wellness stays",
            actionLabel: `${language === "AZ" ? "Başlayan" : language === "RU" ? "От" : "From"} ${formatPrice(320)}`,
            icon: HeartPulse,
            tileBg: "bg-coral-soft text-coral",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.mice
      ? [
          {
            id: "mice",
            href: "/mice",
            title: tHub.services.mice.title,
            subtitle:
              language === "AZ"
                ? "Konfrans, korporativ tədbir və B2B qrup logistikası"
                : language === "RU"
                ? "Конференции, корпоративные выезды и B2B-логистика"
                : language === "AR"
                ? "تنظيم المؤتمرات وفعاليات الشركات والوفود"
                : "Conferences, executive retreats & B2B group travel",
            actionLabel: tHub.services.mice.cta,
            icon: Briefcase,
            tileBg: "bg-wash-lavender text-cobalt",
          },
        ]
      : []),
  ];

  const weekendTours = TOURS.slice(0, 6).map((tour) => {
    const localized = getLocalizedTour(tour, language);
    return {
      id: tour.id,
      href: `/tours/${tour.slug}`,
      title: localized.title,
      subtitle: `${tour.category} · ${localized.duration}`,
      actionLabel:
        language === "AZ"
          ? `${formatPrice(tour.price)}-dən başlayaraq`
          : language === "RU"
          ? `От ${formatPrice(tour.price)}`
          : language === "AR"
          ? `ابتداءً من ${formatPrice(tour.price)}`
          : `Starting from ${formatPrice(tour.price)}`,
      image: tour.image,
    };
  });

  const activeItems = viewMode === "services" ? servicesRows : weekendTours;
  const splitIdx = Math.ceil(activeItems.length / 2);
  const leftItems = activeItems.slice(0, splitIdx);
  const rightItems = activeItems.slice(splitIdx);

  return (
    <section id="services" className="py-20 lg:py-24 bg-white border-t border-slate-100">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Two-Tone Uppercase Heading */}
        <div className="text-center mb-14">
          <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide uppercase">
            <span className="text-cobalt">{headingFirst}</span>{" "}
            <span className="text-sun-warm">{headingSecond}</span>
          </h2>
        </div>

        {/* 2-Column × 3-Row Borderless Hairline Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 lg:gap-y-0 lg:gap-x-14 relative">
          {/* Center thin hairline divider on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-2 start-1/2 -translate-x-1/2 w-px bg-slate-100"
          />

          {[leftItems, rightItems].map((column, colIdx) => (
            <div key={colIdx} className="space-y-8">
              {column.map((item) => {
                const isService = viewMode === "services";
                const serviceItem = item as (typeof servicesRows)[number];
                const tourItem = item as (typeof weekendTours)[number];
                const Icon = isService ? serviceItem.icon : null;

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="group flex items-center gap-5 py-1 transition-colors"
                  >
                    {/* Square Rounded Thumbnail or Icon Tile */}
                    {isService && Icon ? (
                      <div
                        className={`flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-[1.03] ${serviceItem.tileBg}`}
                      >
                        <Icon className="h-8 w-8 stroke-[1.7]" />
                      </div>
                    ) : (
                      <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-2xl bg-wash-input shadow-soft-card">
                        <Image
                          src={tourItem.image}
                          alt={tourItem.title}
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}

                    {/* Clean 3-Line Minimal Metadata */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-sans text-base sm:text-lg font-semibold text-ink-heading group-hover:text-cobalt transition-colors truncate">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-ink-muted line-clamp-1">
                        {item.subtitle}
                      </p>
                      <span className="mt-2.5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-cobalt-bright group-hover:text-cobalt transition-colors">
                        <span>{item.actionLabel}</span>
                        <ArrowRight className="h-4 w-4 rtl:rotate-180 transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Centered Circular Pagination / Directory Switcher */}
        <div className="mt-14 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setViewMode("services")}
            aria-label="Show Travel Services"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors shadow-soft-card cursor-pointer ${
              viewMode === "weekend"
                ? "bg-sun-warm text-white hover:bg-sun"
                : "bg-white text-ink-muted border border-slate-100"
            }`}
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </button>
          <span className="text-xs font-medium text-ink-muted px-2">
            {viewMode === "services"
              ? language === "AZ"
                ? "Xidmətlər (1 / 2)"
                : language === "RU"
                ? "Услуги (1 / 2)"
                : "Services (1 / 2)"
              : language === "AZ"
              ? "Həftəsonu Turlar (2 / 2)"
              : language === "RU"
              ? "Туры выходного дня (2 / 2)"
              : "Weekend Tours (2 / 2)"}
          </span>
          <button
            type="button"
            onClick={() => setViewMode("weekend")}
            aria-label="Show Weekend Tours"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors shadow-soft-card cursor-pointer ${
              viewMode === "services"
                ? "bg-sun-warm text-white hover:bg-sun"
                : "bg-white text-ink-muted border border-slate-100"
            }`}
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </section>
  );
};
