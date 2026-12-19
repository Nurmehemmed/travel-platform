"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin, Clock, Users, Star, Compass, CheckCircle2,
  ChevronRight, MessageCircle, ArrowRight, Utensils,
  Calendar, ShieldCheck, Heart
} from "lucide-react";
import { DestinationDetailData } from "@/lib/destinations-data";
import { TourDetailData } from "@/lib/tours-data";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { useSiteSettings } from "@/lib/settings-context";
import { SubpageNavbar } from "@/components/SubpageNavbar";
import { SERVICE_FLAGS } from "@/lib/service-flags";
import { HomeFooter } from "@/app/_components/home/HomeFooter";
import { CURRENT_BRAND } from "@/lib/brand";
import { GUARANTEED_TOURS_I18N } from "@/lib/tours-i18n";

interface DestinationDetailClientProps {
  destination: DestinationDetailData;
  tours: TourDetailData[];
}

export default function DestinationDetailClient({
  destination,
  tours,
}: DestinationDetailClientProps) {
  const { t, isRtl, language } = useLanguage();
  const { formatPrice } = useCurrency();
  const { settings } = useSiteSettings();
  const gtI18n = GUARANTEED_TOURS_I18N[language] || GUARANTEED_TOURS_I18N.EN;

  return (
    <div className="min-h-screen bg-white text-ink-primary">
      {/* ═══════════════════════════════════════════════════════ NAVBAR */}
      <SubpageNavbar
        backHref="/#destinations"
        backLabel="Destinations"
        centerNav={
          <>
            <Link href="/" className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors">Home</Link>
            <Link href="/#destinations" className="text-sm font-medium text-cobalt transition-colors">Destinations</Link>
            {SERVICE_FLAGS.customItinerary && (
              <Link href="/custom-itinerary" className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors">Custom Tour</Link>
            )}
            {SERVICE_FLAGS.visa && (
              <Link href="/visa" className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors">e-Visa</Link>
            )}
            {SERVICE_FLAGS.transfer && (
              <Link href="/transfer" className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors">Transfer</Link>
            )}
            {SERVICE_FLAGS.esim && (
              <Link href="/esim" className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors">eSIM</Link>
            )}
          </>
        }
        rightSlot={
          <a
            href={`https://wa.me/${settings?.contact?.whatsappClean || "994551003146"}?text=${encodeURIComponent(
              `Hello ${CURRENT_BRAND.name}! I'd like information on visiting ${destination.name}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold bg-sun hover:bg-sun-hover text-brand-950 transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Ask a Local</span>
          </a>
        }
      />

      {/* ── Airy Sunlit Destination Hero ── */}
      <section className="relative bg-gradient-to-b from-wash-heroTop via-wash-heroMid to-wash-heroBot py-12 sm:py-16 pb-20 sm:pb-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-6 text-start">
              <div className="flex items-center gap-2 text-xs text-ink-muted mb-3">
                <Link href="/" className="hover:text-cobalt transition-colors">Home</Link>
                <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                <Link href="/#destinations" className="hover:text-cobalt transition-colors">Destinations</Link>
                <ChevronRight className="h-3 w-3 rtl:rotate-180" />
                <span className="text-cobalt font-semibold">{destination.name}</span>
              </div>

              <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-ink-heading">
                {destination.name}
              </h1>
              <p className="text-sm sm:text-base text-ink-primary/80 mt-3 max-w-xl leading-relaxed">
                {destination.subtitle}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-search-bar ring-8 ring-white/60 bg-white">
                <Image
                  src={destination.heroImage}
                  alt={destination.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Overlapping Quick Facts Strip ── */}
      <div className="relative z-20 -mt-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white border border-sky-100/80 shadow-search-bar">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted block">Distance</span>
            <span className="text-xs sm:text-sm font-semibold text-ink-heading">{destination.distanceFromBaku}</span>
          </div>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted block">Elevation</span>
            <span className="text-xs sm:text-sm font-semibold text-ink-heading">{destination.elevation}</span>
          </div>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted block">Best Season</span>
            <span className="text-xs sm:text-sm font-semibold text-emerald-700">{destination.bestSeason}</span>
          </div>
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted block">Ideal Duration</span>
            <span className="text-xs sm:text-sm font-semibold text-cobalt">{destination.idealStay}</span>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════ DESTINATION CONTENT */}
      <main className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-20 space-y-16">
        {/* Overview & Culture */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft-card space-y-6">
            <div>
              <h2 className="font-sans text-2xl font-semibold text-ink-heading mb-3">
                About {destination.name}
              </h2>
              <p className="text-ink-primary leading-relaxed text-sm sm:text-base">
                {destination.overview}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="font-semibold text-ink-heading text-sm sm:text-base mb-2">History & Cultural Significance</h3>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {destination.cultureAndHistory}
              </p>
            </div>
          </div>

          {/* Right sidebar: Soft Lavender Bespoke CTA card */}
          <div className="rounded-3xl p-7 bg-wash-lavender text-ink-heading shadow-soft-card space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold bg-white text-cobalt">
              Tailor-Made Tour
            </span>
            <h3 className="font-sans text-xl font-semibold text-ink-heading">
              Want a Private Journey to {destination.name}?
            </h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              Build a custom itinerary with a private chauffeur, hotels matched to your budget, and licensed local guides.
            </p>
            {SERVICE_FLAGS.customItinerary ? (
              <Link
                href="/custom-itinerary"
                className="block w-full text-center rounded-xl py-3 px-4 text-xs font-semibold bg-cobalt-bright hover:bg-cobalt text-white transition-colors"
              >
                Plan Your Custom Itinerary
              </Link>
            ) : (
              <a
                href={`https://wa.me/${settings?.contact?.whatsappClean || "994551003146"}?text=${encodeURIComponent(
                  `Hello ${CURRENT_BRAND.name}! I'd like to plan a private visit to ${destination.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center rounded-xl py-3 px-4 text-xs font-semibold bg-cobalt-bright hover:bg-cobalt text-white transition-colors"
              >
                Inquire via WhatsApp
              </a>
            )}
          </div>
        </section>

        {/* Top Highlights Grid */}
        <section>
          <h2 className="font-sans text-2xl font-semibold text-ink-heading mb-7">
            Must-See Highlights in {destination.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {destination.topHighlights.map((hl, i) => (
              <div
                key={i}
                className="group rounded-2xl bg-white overflow-hidden shadow-soft-card hover:shadow-search-bar transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-wash-input">
                  <Image
                    src={hl.image}
                    alt={hl.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[11px] font-semibold text-cobalt mb-1">Highlight #{i + 1}</span>
                  <h3 className="font-semibold text-ink-heading text-base mb-1.5">{hl.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{hl.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Culinary & Local Tips */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="bg-wash-input/70 rounded-3xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-sans text-xl font-semibold text-ink-heading mb-5">
              <Utensils className="h-5 w-5 text-sun-warm" />
              <span>What to Taste in {destination.name}</span>
            </h2>
            <div className="space-y-3.5">
              {destination.culinarySpecialties.map((dish, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white shadow-2xs">
                  <h3 className="font-semibold text-xs sm:text-sm text-ink-heading">{dish.name}</h3>
                  <p className="text-xs text-ink-muted mt-1">{dish.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-wash-sky/60 rounded-3xl p-6 sm:p-8">
            <h2 className="flex items-center gap-2 font-sans text-xl font-semibold text-ink-heading mb-5">
              <Compass className="h-5 w-5 text-cobalt" />
              <span>Insider Travel Tips</span>
            </h2>
            <ul className="space-y-3.5">
              {destination.localTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-primary leading-relaxed">
                  <CheckCircle2 className="h-4 w-4 text-cobalt shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Available Tours visiting this destination */}
        <section className="pt-8 border-t border-slate-100">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="font-sans text-2xl font-semibold text-ink-heading">
                Tours & Day Trips Visiting {destination.name}
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted mt-1">
                Small-group and private tours with guaranteed departures.
              </p>
            </div>
            <Link
              href="/#tours"
              className="hidden sm:flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline"
            >
              <span>View All Tours</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {tours.map((tour) => (
              <Link
                key={tour.id}
                href={`/tours/${tour.slug}`}
                className="group rounded-2xl bg-white overflow-hidden shadow-soft-card hover:shadow-search-bar transition-shadow flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-wash-input">
                  <Image
                    src={tour.heroImage}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-1 text-xs font-medium text-ink-muted mb-1.5">
                    <Star className="h-3.5 w-3.5 fill-sun text-sun" />
                    <span className="text-ink-heading font-semibold">{tour.rating}</span>
                    <span>({tour.reviewCount})</span>
                  </div>
                  <h3 className="font-sans font-semibold text-ink-heading text-base group-hover:text-cobalt transition-colors line-clamp-2">
                    {tour.title}
                  </h3>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{gtI18n.instantConfirmation}</span>
                    </span>
                    <span className="text-lg font-bold text-ink-heading">{formatPrice(tour.price)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
