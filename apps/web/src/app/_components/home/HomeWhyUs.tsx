"use client";

import React from "react";
import { FileCheck2, Car, Compass, Headset, Award } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { CURRENT_BRAND } from "@/lib/brand";
import { SERVICE_FLAGS } from "@/lib/service-flags";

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
    ...(SERVICE_FLAGS.visa
      ? [
          {
            icon: FileCheck2,
            title:
              language === "AZ"
                ? "Rəsmi ASAN e-Viza"
                : language === "RU"
                ? "Официальная e-Visa"
                : language === "AR"
                ? "شريك ASAN الرسمي"
                : "Official ASAN e-Visa",
            desc:
              language === "AZ"
                ? "95+ ölkə üçün 3 saatlıq təcili və standart rəsmi viza dəstəyi."
                : language === "RU"
                ? "Официальная электронная виза за 3 часа или 3 рабочих дня онлайн."
                : language === "AR"
                ? "تأشيرة إلكترونية رسمية خلال 3 ساعات أو 3 أيام عمل بسهولة."
                : "Fast 3-hour urgent or 3-day standard electronic visa support for 95+ countries.",
          },
        ]
      : [
          {
            icon: Car,
            title:
              language === "AZ"
                ? "24/7 Transfer & eSIM"
                : language === "RU"
                ? "Трансферы и eSIM 4G/5G"
                : language === "AR"
                ? "التوصيل وeSIM الفوري"
                : "Airport Transfers & eSIM",
            desc:
              language === "AZ"
                ? "GYD hava limanından qarşılama və ani QR kodlu 4G/5G mobil internet."
                : language === "RU"
                ? "Встреча в аэропорту Баку 24/7 и мгновенный 4G/5G интернет по QR."
                : language === "AR"
                ? "استقبال خاص في مطار باكو مع شريحة إنترنت eSIM جاهزة فور الوصول."
                : "24/7 GYD private airport pickups paired with instant 4G/5G QR eSIM connectivity.",
          },
        ]),
    {
      icon: Compass,
      title: t.whyUs.feature1Title || "25+ Years Local DMC",
      desc:
        t.whyUs.feature1Desc ||
        "Licensed Baku specialists curating private & small-group Silk Road itineraries.",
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
          ? "2,400+ məmnun səyahətçi, şəffaf qiymətlər və 24 saat pulsuz ləğv."
          : language === "RU"
          ? "Более 2400 отзывов, честные цены и бесплатная отмена за 24 часа."
          : language === "AR"
          ? "أكثر من 2400 مسافر سعيد مع أسعار شفافة وإلغاء مجاني قبل 24 ساعة."
          : "Trusted by 2,400+ travelers with transparent pricing and free 24h cancellation.",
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
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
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
