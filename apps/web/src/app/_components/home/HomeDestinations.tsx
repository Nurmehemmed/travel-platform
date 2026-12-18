"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export const HomeDestinations: React.FC = () => {
  const { t, language } = useLanguage();

  const heading =
    language === "AZ"
      ? "SİZİN ÜÇÜN ƏN YAXŞI YERLƏR"
      : language === "RU"
      ? "ЛУЧШИЕ РЕГИОНЫ ДЛЯ ВАС"
      : language === "FR"
      ? "MEILLEURES DESTINATIONS POUR VOUS"
      : language === "AR"
      ? "أفضل الوجهات لك في أذربيجان"
      : language === "DE"
      ? "DIE BESTEN REISEZIELE FÜR SIE"
      : "BEST PLACES FOR YOU";

  const featuredRow = [
    {
      slug: "baku",
      name: t.destinations.bakuName || "Baku",
      image: "/images/baku-maiden-tower-wide.jpg",
    },
    {
      slug: "gabala",
      name:
        language === "AZ"
          ? "Qəbələ"
          : language === "RU"
          ? "Габала"
          : language === "AR"
          ? "غابالا"
          : "Gabala",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000&q=80",
    },
    {
      slug: "sheki",
      name: t.destinations.shekiName || "Sheki",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000&q=80",
    },
  ];

  const secondaryRow = [
    {
      slug: "gobustan",
      name: t.destinations.gobustanName || "Gobustan",
      image: "https://images.unsplash.com/photo-1519181245277-cffeb31da2e3?w=800&q=80",
    },
    {
      slug: "shahdag",
      name:
        language === "AZ"
          ? "Şahdağ"
          : language === "RU"
          ? "Шахдаг"
          : language === "AR"
          ? "شاهداغ"
          : "Shahdag",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    },
    {
      slug: "absheron",
      name:
        language === "AZ"
          ? "Abşeron"
          : language === "RU"
          ? "Апшерон"
          : language === "AR"
          ? "أبشيرون"
          : "Absheron",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80",
    },
    {
      slug: "naftalan",
      name:
        language === "AZ"
          ? "Naftalan"
          : language === "RU"
          ? "Нафталан"
          : language === "AR"
          ? "نفطالان"
          : "Naftalan",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    },
  ];

  return (
    <section id="destinations" className="py-20 lg:py-28 bg-white overflow-x-clip">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-wide text-ink-heading uppercase">
          {heading}
        </h2>
      </div>

      {/* Organic Soft Periwinkle-Lavender Panel Flowing Toward End Edge */}
      <div className="mx-auto max-w-[1360px] ps-4 sm:ps-6 lg:ps-12 pe-0">
        <div className="rounded-s-[36px] lg:rounded-s-[56px] bg-wash-lavender py-12 sm:py-16 ps-6 sm:ps-10 lg:ps-14 pe-6 sm:pe-10 lg:pe-16">
          <div className="mx-auto max-w-5xl">
            {/* Row 1: 3 Wide Landscape Cards — Name Above Clean Photo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
              {featuredRow.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="group block"
                >
                  <p className="font-sans text-sm sm:text-base font-medium text-ink-heading mb-2.5 group-hover:text-cobalt transition-colors">
                    {dest.name}
                  </p>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white shadow-soft-card">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 340px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* Row 2: 4 Clean Square Cards — Name Above Clean Photo */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 lg:gap-6 mt-9">
              {secondaryRow.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="group block"
                >
                  <p className="font-sans text-sm sm:text-base font-medium text-ink-heading mb-2.5 group-hover:text-cobalt transition-colors">
                    {dest.name}
                  </p>
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white shadow-soft-card">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 240px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
