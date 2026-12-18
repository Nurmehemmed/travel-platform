"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";

export const HomeCtaBanner: React.FC = () => {
  const { language, showToast } = useLanguage();
  const [email, setEmail] = useState("");

  const heading =
    language === "AZ"
      ? "Endirimlər və yeniliklər üçün abunə ol"
      : language === "RU"
      ? "Подпишитесь на сезонные предложения"
      : language === "FR"
      ? "Recevez nos offres saisonnières"
      : language === "AR"
      ? "اشترك للحصول على العروض الموسمية"
      : language === "DE"
      ? "Saisonale Angebote & Routen erhalten"
      : "Subscribe for seasonal offers & new routes";

  const placeholder =
    language === "AZ"
      ? "E-poçt ünvanınız"
      : language === "RU"
      ? "Ваш email адрес"
      : language === "AR"
      ? "بريدك الإلكتروني"
      : "Your email address";

  const btnText =
    language === "AZ"
      ? "Göndər"
      : language === "RU"
      ? "Подписаться"
      : language === "AR"
      ? "إرسال"
      : "Send";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail("");
    showToast(
      language === "AZ"
        ? "Abunəliyiniz qeydə alındı!"
        : language === "RU"
        ? "Спасибо! Вы успешно подписаны."
        : language === "AR"
        ? "تم تسجيل اشتراكك بنجاح!"
        : "Thank you! You're subscribed to seasonal updates.",
      "success"
    );
  };

  return (
    <section className="relative mt-10 bg-cobalt-bright">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left: Headline + Flush White Email Input + Golden Submit Button */}
          <div className="lg:col-span-7 text-start">
            <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-white leading-snug max-w-lg">
              {heading}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-7 flex flex-col sm:flex-row items-stretch max-w-lg rounded-xl overflow-hidden shadow-search-bar bg-white"
            >
              <input
                id="home-newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
                className="flex-1 bg-white px-5 py-3.5 text-sm text-ink-heading placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="submit"
                className="bg-sun hover:bg-sun-hover text-brand-950 font-semibold text-sm px-8 py-3.5 transition-colors cursor-pointer shrink-0"
              >
                {btnText}
              </button>
            </form>
          </div>

          {/* Right: Clean Travel Accent Image Breaking Gently Upward */}
          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="relative -mt-24 -mb-6 w-full max-w-[360px] aspect-[4/3] rounded-3xl overflow-hidden shadow-search-bar ring-8 ring-white/25">
              <Image
                src="/images/baku-maiden-tower-wide.jpg"
                alt="Scenic Azerbaijan travel experience"
                fill
                sizes="360px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
