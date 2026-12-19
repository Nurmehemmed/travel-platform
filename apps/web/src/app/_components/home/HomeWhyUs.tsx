"use client";

import React from "react";
import { Compass, Headset, Award } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { CURRENT_BRAND } from "@/lib/brand";

export const HomeWhyUs: React.FC = () => {
  const { language, t } = useLanguage();

  const prefix =
    language === "AZ"
      ? "NİYƏ"
      : language === "RU"
      ? "ПОЧЕМУ"
      : language === "FR"
      ? "POURQUOI"
      : language === "AR"
      ? "لماذا"
      : language === "DE"
      ? "WARUM"
      : "WHY";

  const pillars = [
    {
      icon: Compass,
      title: t.whyUs.feature1Title || "25+ Years Local DMC",
      desc:
        t.whyUs.feature1Desc ||
        "Licensed Baku specialists curating private & small-group routes across Azerbaijan.",
    },
    {
      icon: Headset,
      title:
        language === "AZ"
          ? "24/7 Canlı Dəstək"
          : language === "RU"
          ? "Поддержка 24/7"
          : language === "AR"
          ? "دعم متواصل 24/7"
          : "24/7 Local Concierge",
      desc:
        language === "AZ"
          ? "WhatsApp və yerli ofisimizlə səyahət boyu fasiləsiz kömək."
          : language === "RU"
          ? "Прямая связь с командой в Баку через WhatsApp в любое время."
          : language === "AR"
          ? "تواصل مباشر عبر واتساب مع فريقنا المحلي في باكو طوال رحلتك."
          : "Direct WhatsApp assistance from our Baku operations desk whenever you need it.",
    },
    {
      icon: Award,
      title:
        language === "AZ"
          ? "4.9★ Təsdiqlənmiş Reytinq"
          : language === "RU"
          ? "Рейтинг 4.9★"
          : language === "AR"
          ? "تقييم 4.9★ موثق"
          : "4.9★ Verified Rating",
      desc:
        language === "AZ"
          ? "500+ beşulduzlu rəy, şəffaf qiymətlər və 24 saat pulsuz ləğv."
          : language === "RU"
          ? "Более 500 отзывов 5★, честные цены и бесплатная отмена за 24 часа."
          : language === "AR"
          ? "أكثر من 500 تقييم 5★ مع أسعار شفافة وإلغاء مجاني قبل 24 ساعة."
          : "500+ verified 5-star reviews with transparent pricing and free 24h cancellation.",
    },
  ];

  return (
    <section id="about" className="pt-12 pb-6 bg-white">
      {/* Mixed-weight centered heading on crisp white */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 text-center mb-10">
        <h2 className="font-sans text-2xl sm:text-3xl tracking-wide text-ink-heading uppercase">
          <span className="font-normal text-ink-muted">{prefix}</span>{" "}
          <span className="font-semibold text-ink-heading">{CURRENT_BRAND.name.toUpperCase()}?</span>
        </h2>
      </div>

      {/* Full-bleed soft ice-blue band */}
      <div className="bg-wash-sky py-16 sm:py-20">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-cobalt text-white shadow-soft-card mb-6">
                    <Icon className="h-9 w-9 stroke-[1.6]" />
                  </div>
                  <h3 className="font-sans text-base font-semibold text-ink-heading mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-[240px]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
