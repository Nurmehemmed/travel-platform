"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { SERVICE_FLAGS } from "@/lib/service-flags";

interface HomeHeroProps {
  currentSlide?: number;
  setCurrentSlide?: React.Dispatch<React.SetStateAction<number>>;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  setActiveFilter?: (f: string) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = () => {
  const { language } = useLanguage();

  const headline =
    language === "AZ"
      ? "Hər kəsə uyğun səyahət seçimi"
      : language === "RU"
      ? "Путешествия по Азербайджану без забот"
      : language === "FR"
      ? "L'Azerbaïdjan, ouvert et sur mesure"
      : language === "AR"
      ? "تجارب سفر مريحة ومخصصة في أذربيجان"
      : language === "DE"
      ? "Aserbaidschan entspannt entdecken"
      : "Thoughtful journeys across Azerbaijan";

  const subtitle = SERVICE_FLAGS.visa
    ? language === "AZ"
      ? "Bakıdan Böyük Qafqaz zirvələrinə qədər fərdi turlar, rəsmi ASAN e-Viza və komfortlu transferlər — hamısı bir yerdə."
      : language === "RU"
      ? "Авторские туры от Баку до вершин Кавказа, официальная e-Visa и комфортные трансферы — спокойно и прозрачно."
      : language === "FR"
      ? "Circuits privés de Bakou aux sommets du Caucase, e-Visa officiel ASAN et transferts confortables."
      : language === "AR"
      ? "جولات خاصة من باكو إلى جبال القوقاز، تأشيرة ASAN الرسمية وتوصيل مريح من المطار."
      : language === "DE"
      ? "Private Touren von Baku in den Kaukasus, offizielles ASAN e-Visum und komfortable Transfers."
      : "Curated private & small-group tours from Baku to the Great Caucasus, paired with official ASAN e-Visa and airport transfers."
    : language === "AZ"
      ? "Bakıdan Böyük Qafqaz zirvələrinə qədər fərdi turlar, komfortlu hava limanı transferləri və 4G/5G eSIM — hamısı bir yerdə."
      : language === "RU"
      ? "Авторские туры от Баку до вершин Кавказа, комфортные трансферы из аэропорта и туристическая eSIM 4G/5G."
      : language === "FR"
      ? "Circuits privés de Bakou aux sommets du Caucase, transferts aéroport confortables et eSIM 4G/5G instantanée."
      : language === "AR"
      ? "جولات خاصة من باكو إلى جبال القوقاز، مع خدمة توصيل مطار باكو وشريحة إنترنت eSIM الفورية."
      : language === "DE"
      ? "Private Touren von Baku in den Kaukasus, komfortable Flughafentransfers und sofortige 4G/5G-eSIM."
      : "Curated private & small-group tours from Baku to the Great Caucasus, paired with 24/7 airport transfers and instant 4G/5G eSIM.";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-wash-heroTop via-wash-heroMid to-wash-heroBot pt-24 sm:pt-28 pb-16 sm:pb-24">
      {/* Subtle atmospheric sunlit cloud glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-[-10%] h-[420px] w-[520px] rounded-full bg-white/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-[-5%] h-[360px] w-[540px] rounded-full bg-white/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-white/70 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-10">
          {/* Left: Clean Editorial Copy (single clear focal pair, search capsule handles action below) */}
          <div className="lg:col-span-6 text-start">
            <h1 className="font-sans text-3xl sm:text-5xl lg:text-[48px] font-semibold text-ink-heading leading-[1.15] tracking-tight">
              {headline}
            </h1>

            <p className="mt-4 max-w-lg text-sm sm:text-[17px] text-ink-primary/85 leading-relaxed font-normal">
              {subtitle}
            </p>
          </div>

          {/* Right: Airy Floating Baku Landmarks Visual */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[490px] aspect-[16/10] sm:aspect-[16/11] rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-search-bar ring-8 ring-white/50">
              <Image
                src="/images/hero-baku-island.jpg"
                alt="Baku landmarks floating island featuring Maiden Tower, Flame Towers, Heydar Aliyev Center, and cable cars"
                fill
                priority
                unoptimized
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover object-center"
              />
              {/* Soft bottom cloud mist tying image smoothly into the bright hero */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-wash-heroMid/60 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
