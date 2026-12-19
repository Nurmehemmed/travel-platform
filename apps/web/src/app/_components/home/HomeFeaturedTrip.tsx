"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { SERVICE_FLAGS } from "@/lib/service-flags";

export const HomeFeaturedTrip: React.FC = () => {
  const { language } = useLanguage();

  const eyebrow =
    language === "AZ"
      ? "Həftəsonu 2 günlük fərdi və qrup turu"
      : language === "RU"
      ? "2-дневный тур выходного дня"
      : language === "FR"
      ? "Escapade week-end 2 jours"
      : language === "AR"
      ? "رحلة نهاية أسبوع خاصة لمدة يومين"
      : language === "DE"
      ? "2-tägige Wochenend- & Privattour"
      : "2-Day Weekend & Bespoke Journey";

  const title =
    language === "AZ"
      ? "Şəki · Qəbələ · Qafqaz turu"
      : language === "RU"
      ? "Тур Шеки · Габала · Кавказ"
      : language === "FR"
      ? "Circuit Sheki · Gabala · Caucase"
      : language === "AR"
      ? "جولة شيكي · غابالا · القوقاز"
      : language === "DE"
      ? "Sheki · Gabala · Kaukasus Tour"
      : "Sheki · Gabala · Caucasus Route";

  const meta =
    language === "AZ"
      ? "Fərdi marşrut · Hər həftəsonu çıxış"
      : language === "RU"
      ? "Гибкие даты · Индивидуально или в мини-группе"
      : language === "AR"
      ? "مواعيد مرنة · رحلة خاصة أو مجموعة صغيرة"
      : "Flexible dates · Private or small group";

  const cta =
    language === "AZ"
      ? "Marşrutu qur"
      : language === "RU"
      ? "Собрать маршрут"
      : language === "FR"
      ? "Personnaliser"
      : language === "AR"
      ? "صمّم رحلتك"
      : language === "DE"
      ? "Route planen"
      : "Plan This Route";

  return (
    <section className="py-20 lg:py-28 bg-[#F6FAFE]">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left: 2x2 Interlocking Asymmetric Photo Masonry */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-soft-card bg-white">
                <Image
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80"
                  alt="Sheki mountain valley"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-soft-card bg-white">
                <Image
                  src="/images/baku-old-city.jpg"
                  alt="Old City stone streets"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-4 pt-6 sm:pt-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-soft-card bg-white">
                <Image
                  src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=80"
                  alt="Great Caucasus alpine peaks"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-soft-card bg-white">
                <Image
                  src="https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=700&q=80"
                  alt="Azerbaijan natural landscapes"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Minimalist Editorial Copy Stack */}
          <div className="lg:col-span-6 lg:ps-6 text-start">
            <p className="text-sm font-medium text-ink-muted">{eyebrow}</p>
            <h2 className="mt-3 font-sans text-3xl sm:text-4xl font-semibold text-ink-heading leading-tight">
              {title}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-ink-primary/80">
              {meta}
            </p>
            <div className="mt-8">
              <Link
                href={SERVICE_FLAGS.customItinerary ? "/custom-itinerary" : "/tours/sheki-cultural-journey"}
                className="inline-flex items-center justify-center rounded-xl bg-cobalt-bright hover:bg-cobalt text-white px-8 py-3.5 text-sm font-medium transition-colors shadow-soft-card"
              >
                {cta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
