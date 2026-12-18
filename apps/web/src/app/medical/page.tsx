"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, ArrowLeft, Check, Droplets, Mountain, Waves, Stethoscope, Banknote, PlaneLanding, Languages, BedDouble } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";
import { SubpageNavbar } from "@/components/SubpageNavbar";
import { HomeFooter } from "@/app/_components/home/HomeFooter";
import { CURRENT_BRAND } from "@/lib/brand";

const PACKAGES = [
  {
    id: "naftalan",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
    days: 5,
    includes: ["Hotel (Naftalan Resort)", "Daily crude oil bath therapy", "Doctor consultations", "Baku ↔ Naftalan transfer", "Breakfast & dinner"],
    priceFrom: 650,
  },
  {
    id: "shahdag",
    icon: Mountain,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    days: 4,
    includes: ["Mountain lodge accommodation", "Guided alpine hikes", "Hydrotherapy & sauna access", "Baku → Shahdag transfer", "Half-board meals"],
    priceFrom: 480,
  },
  {
    id: "thermal",
    icon: Waves,
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
    days: 3,
    includes: ["Nakhchivan thermal springs", "Hot spring pool sessions", "Traditional Azerbaijani spa", "Transfer from Baku (flight)", "Hotel accommodation"],
    priceFrom: 320,
  },
];

export default function MedicalTourismPage() {
  const { language } = useLanguage();
  const { settings: siteConfig } = useSiteSettings();

  const badge    = language === "AZ" ? "TİBBİ TURİZM" : language === "RU" ? "МЕДИЦИНСКИЙ ТУРИЗМ" : language === "AR" ? "السياحة الطبية" : "MEDICAL TOURISM";
  const title    = language === "AZ" ? "Sağlık & Wellness Paketləri" : language === "RU" ? "Оздоровление в Азербайджане" : language === "AR" ? "السياحة الصحية والعلاجية" : "Health & Wellness in Azerbaijan";
  const subtitle = language === "AZ" ? "Naftalanın neft terapiyasından Şahdağ sağlamlıq retreatına qədər — unikal Azərbaycan wellness paketləri." : language === "RU" ? "От уникальных нефтяных ванн Нафталана до горного велнеса Шахдага." : language === "AR" ? "من حمامات النفط الفريدة في نفطلان إلى الهواء الجبلي في شهداغ." : "From Naftalan crude oil baths to Shahdag mountain wellness — unique Azerbaijan health packages.";
  const daysLabel = language === "AZ" ? "gün" : language === "RU" ? "дней" : language === "AR" ? "أيام" : "Days";
  const bookBtn  = language === "AZ" ? "WhatsApp ilə Sifariş" : language === "RU" ? "Забронировать" : language === "AR" ? "احجز الآن" : "Request Package via WhatsApp";
  const backHome = language === "AZ" ? "Əsas Səhifə" : language === "RU" ? "Главная" : language === "AR" ? "الرئيسية" : "Back to Home";

  const pkgNames = [
    language === "AZ" ? "Naftalan Neft Terapiyası" : language === "RU" ? "Нефтяная ванна Нафталан" : language === "AR" ? "علاج نفطلان" : "Naftalan Crude Oil Therapy",
    language === "AZ" ? "Şahdağ Dağ Wellness" : language === "RU" ? "Горный велнес Шахдаг" : language === "AR" ? "ويلنس جبال شهداغ" : "Shahdag Mountain Wellness",
    language === "AZ" ? "Naxçıvan Termal Bulaqları" : language === "RU" ? "Термальные источники Нахчывана" : language === "AR" ? "ينابيع نخيجوان الحرارية" : "Nakhchivan Thermal Springs",
  ];

  const pkgDescs = [
    language === "AZ" ? "Dünyanın 2 neft kurortundan birinin müalicəvi terapiyası. Artrit, dəri problemləri üçün effektiv." : language === "RU" ? "Лечение в одном из двух нефтяных курортов мира. Эффективно при артрите и кожных болезнях." : language === "AR" ? "علاج في أحد منتجعين نفطيين فريدين في العالم. فعّال ضد التهاب المفاصل وأمراض الجلد." : "Treatment at one of only two crude oil resorts in the world. Effective for arthritis and skin conditions.",
    language === "AZ" ? "4,243 metr yüksəklikdə dağ havası terapiyası, hidroterapiya və alpın trekkinq." : language === "RU" ? "Горный воздух, гидротерапия и треккинг на высоте 4243 м на Шахдаге." : language === "AR" ? "علاج بهواء الجبال والعلاج المائي على ارتفاع 4243 متراً في شهداغ." : "Mountain air therapy, hydrotherapy and alpine trekking at 4,243m on Shahdag.",
    language === "AZ" ? "Naxçıvanın mineral termal sularında müalicə, stres azaltma və bədən yenilənməsi." : language === "RU" ? "Минеральные термальные воды Нахчывана: снятие стресса и полное омоложение." : language === "AR" ? "علاج بمياه نخيجوان المعدنية الحرارية وتجديد الجسم." : "Mineral thermal waters of Nakhchivan: stress relief and full body rejuvenation.",
  ];

  const whyPoints = [
    { icon: Stethoscope, text: language === "AZ" ? "JCI sertifikatlı tibb müəssisələri" : language === "RU" ? "Клиники с сертификатом JCI" : language === "AR" ? "مرافق طبية معتمدة من JCI" : "JCI-accredited medical facilities" },
    { icon: Banknote, text: language === "AZ" ? "Avropadan 60-80% ucuz" : language === "RU" ? "На 60–80% дешевле, чем в Европе" : language === "AR" ? "أرخص بنسبة 60-80% من أوروبا" : "60–80% lower cost than European clinics" },
    { icon: PlaneLanding, text: language === "AZ" ? "Birbaşa reyslərlə əlçatımlı" : language === "RU" ? "Прямые рейсы из многих стран" : language === "AR" ? "رحلات مباشرة من دول عديدة" : "Direct flights from many countries" },
    { icon: Languages, text: language === "AZ" ? "Ərəbcə & rusca danışan heyət" : language === "RU" ? "Русскоязычный персонал" : language === "AR" ? "طاقم طبي ناطق بالعربية" : "Arabic & Russian-speaking staff" },
    { icon: BedDouble, text: language === "AZ" ? "Premium hamısı daxil paketlər" : language === "RU" ? "Пакеты «всё включено»" : language === "AR" ? "باقات شاملة فاخرة" : "All-inclusive premium packages" },
  ];

  return (
    <div className="min-h-screen bg-white text-ink-primary">
      {/* Navbar */}
      <SubpageNavbar backLabel={backHome} />

      {/* Airy Sunlit Hero */}
      <section className="relative py-16 sm:py-24 text-center bg-gradient-to-b from-wash-heroTop via-wash-heroMid to-wash-heroBot">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
          <span className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest mb-6 bg-white/85 text-cobalt">
            {badge}
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-semibold text-ink-heading leading-tight mb-5">{title}</h1>
          <p className="text-ink-primary/80 text-base sm:text-lg leading-relaxed mb-9">{subtitle}</p>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsappClean}?text=${encodeURIComponent(`Hello ${CURRENT_BRAND.name}! I'm interested in a Medical / Wellness tourism package in Azerbaijan.`)}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-semibold text-sm bg-sun hover:bg-sun-hover text-brand-950 transition-colors shadow-soft-card"
          >
            <MessageCircle className="h-4 w-4" />
            {bookBtn}
          </a>
        </div>
      </section>

      {/* Why points strip */}
      <section className="py-10 bg-wash-sky">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {whyPoints.map((pt, i) => (
              <div key={i} className="flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-ink-heading shadow-2xs">
                <pt.icon className="h-4 w-4 text-cobalt shrink-0" /><span>{pt.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt mb-2">{language === "AZ" ? "PAKET SEÇİMLƏRİ" : language === "RU" ? "ВЫБОР ПАКЕТА" : language === "AR" ? "اختيار الباقة" : "PACKAGE OPTIONS"}</p>
            <h2 className="font-sans text-3xl sm:text-4xl font-semibold text-ink-heading">{title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, i) => (
              <div key={pkg.id} className="rounded-2xl overflow-hidden bg-white shadow-soft-card hover:shadow-search-bar flex flex-col transition-shadow duration-200">
                <div className="relative aspect-[16/10] overflow-hidden bg-wash-input">
                  <Image src={pkg.image} alt={pkgNames[i] ?? ""} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-cobalt mb-1.5">{pkg.days} {daysLabel}</span>
                  <h3 className="font-sans text-xl font-semibold text-ink-heading mb-2">{pkgNames[i]}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-5">{pkgDescs[i]}</p>
                  <ul className="space-y-2 mb-6">
                    {pkg.includes.map((item, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-ink-primary">
                        <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" /><span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-ink-muted block">{language === "AZ" ? "Başlanğıc qiymət" : language === "RU" ? "От" : language === "AR" ? "يبدأ من" : "From"}</span>
                      <span className="text-2xl font-bold text-ink-heading">${pkg.priceFrom}</span>
                      <span className="text-xs text-ink-muted"> /person</span>
                    </div>
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappClean}?text=${encodeURIComponent(`Hello ${CURRENT_BRAND.name}! I'm interested in the "${pkgNames[i]}" wellness package (${pkg.days} days, from $${pkg.priceFrom}).`)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white bg-cobalt-bright hover:bg-cobalt transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />{bookBtn}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center bg-cobalt-bright">
        <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
          <h2 className="font-sans text-3xl font-semibold text-white mb-4">
            {language === "AZ" ? "Fərdi Proqram İstəyirsiniz?" : language === "RU" ? "Нужна индивидуальная программа?" : language === "AR" ? "هل تريد برنامجاً مخصصاً؟" : "Need a Custom Programme?"}
          </h2>
          <p className="text-white/85 mb-8 text-sm">
            {language === "AZ" ? "Komandamız sağlamlıq hədəflərinizə uyğun paket hazırlayacaq." : language === "RU" ? "Наша команда составит программу под ваши цели." : language === "AR" ? "سيقوم فريقنا بإعداد برنامج يناسب أهدافك." : "Our team will build a package around your health goals."}
          </p>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsappClean}?text=${encodeURIComponent("Hello! I'd like a custom Medical Tourism programme in Azerbaijan.")}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 font-semibold text-sm bg-sun hover:bg-sun-hover text-brand-950 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            {language === "AZ" ? "WhatsApp ilə Əlaqə" : language === "RU" ? "Написать в WhatsApp" : language === "AR" ? "تواصل عبر واتساب" : "Ask a Specialist on WhatsApp"}
          </a>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
