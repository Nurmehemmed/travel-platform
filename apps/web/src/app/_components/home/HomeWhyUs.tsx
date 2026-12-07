"use client";

import React from "react";
import Image from "next/image";
import { Shield, Award, Globe, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { CURRENT_BRAND } from "@/lib/brand";

export const HomeWhyUs: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="about" className="py-20 bg-brand-800">
      <div className="container-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="section-label mb-3 text-accent-400">
              {t.whyUs.badge}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mb-5">
              {t.whyUs.title}
            </h2>
            <p className="text-white/80 leading-relaxed mb-8 text-base">
              {language === "AZ"
                ? `${CURRENT_BRAND.name} ilə Azərbaycanı yerli bələdçilərlə tanıyın. Biz qədim İpək Yolu irsini, zəngin mətbəxi və Qafqazın təbiətini birləşdirən fərdi və kiçik qrup səyahətləri təşkil edirik.`
                : language === "RU"
                ? `Путешествуйте по Азербайджану с местными специалистами ${CURRENT_BRAND.name}. Мы организуем индивидуальные и малые групповые туры, объединяя историю Шёлкового пути и маршруты Большого Кавказа.`
                : language === "FR"
                ? `Voyagez en Azerbaïdjan avec les spécialistes locaux de ${CURRENT_BRAND.name}. Nous organisons des circuits privés et en petit groupe entre patrimoine de la Route de la Soie et montagnes du Caucase.`
                : language === "AR"
                ? `استكشف أذربيجان مع خبراء ${CURRENT_BRAND.name} المحليين في باكو. ننظّم جولات خاصة ومجموعات صغيرة تجمع بين تاريخ طريق الحرير ومسارات جبال القوقاز.`
                : language === "DE"
                ? `Reisen Sie mit lokalen Experten von ${CURRENT_BRAND.name} durch Aserbaidschan. Wir organisieren Privat- und Kleingruppentouren zwischen Seidenstraßen-Erbe und Kaukasus-Bergen.`
                : `Travel Azerbaijan with Baku-based specialists at ${CURRENT_BRAND.name}. We operate private excursions and small-group tours combining Silk Road heritage with Great Caucasus mountain routes.`}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Globe, title: t.whyUs.feature1Title, desc: t.whyUs.feature1Desc },
                { icon: Shield, title: t.whyUs.feature2Title, desc: t.whyUs.feature2Desc },
                { icon: Award, title: t.whyUs.feature3Title, desc: t.whyUs.feature3Desc },
                { icon: MessageCircle, title: t.whyUs.feature4Title, desc: t.whyUs.feature4Desc },
              ].map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl p-5 bg-white/[0.07] border border-white/10 transition-colors duration-200 hover:bg-white/10"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-500/20">
                      <f.icon className="h-4 w-4 text-accent-400" />
                    </div>
                    <p className="text-sm font-semibold text-white">{f.title}</p>
                  </div>
                  <p className="text-xs text-white/65 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[380px] sm:h-[440px] md:h-[480px]">
            <div className="absolute end-0 top-0 h-[300px] w-[75%] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=1200&q=85"
                alt="Baku skyline"
                fill
                sizes="(max-width: 768px) 75vw, 600px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 start-0 h-[200px] w-[55%] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/baku-old-city.jpg"
                alt="Old City Baku"
                fill
                sizes="(max-width: 768px) 55vw, 450px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-0 end-0 h-[160px] w-[35%] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=85"
                alt="Azerbaijan landscape"
                fill
                sizes="(max-width: 768px) 35vw, 300px"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-28 end-4 flex flex-col items-center justify-center rounded-2xl bg-accent-500 px-4 py-3 shadow-md">
              <span className="text-2xl font-bold text-brand-900">4.9</span>
              <span className="text-xs font-bold text-brand-900/90">TripAdvisor</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
