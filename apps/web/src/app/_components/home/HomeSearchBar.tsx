"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Compass, Car, Users, FileCheck2, Sparkles, X, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { SERVICE_FLAGS } from "@/lib/service-flags";

interface HomeSearchBarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeDuration?: string;
  setActiveDuration?: (d: string) => void;
  activeFilter?: string;
  setActiveFilter?: (f: string) => void;
  toursCount?: number;
}

type SearchTab = "tours" | "transfer" | "services";

export const HomeSearchBar: React.FC<HomeSearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  activeFilter = "All",
  setActiveFilter,
}) => {
  const router = useRouter();
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<SearchTab>("tours");
  const [transferAirport, setTransferAirport] = useState("GYD");
  const [transferGroup, setTransferGroup] = useState("sedan");
  const serviceOptions = [
    ...(SERVICE_FLAGS.visa
      ? [
          {
            value: "/visa",
            label:
              language === "AZ"
                ? "Rəsmi ASAN e-Viza (3 saat / 3 gün)"
                : language === "RU"
                ? "Официальная ASAN e-Visa (3 часа / 3 дня)"
                : language === "AR"
                ? "تأشيرة ASAN الرسمية (3 ساعات / 3 أيام)"
                : "Official ASAN e-Visa (3-Hour Urgent / Standard)",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.transfer
      ? [
          {
            value: "/transfer",
            label:
              language === "AZ"
                ? "Hava Limanı Transferi (24/7 GYD)"
                : language === "RU"
                ? "Трансфер из аэропорта Баку (24/7 GYD)"
                : language === "AR"
                ? "توصيل خاص من مطار باكو (24/7 GYD)"
                : "Baku Airport Private Transfer (24/7 GYD)",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.esim
      ? [
          {
            value: "/esim",
            label:
              language === "AZ"
                ? "Turist 4G/5G eSIM (Ani QR kod)"
                : language === "RU"
                ? "Туристическая eSIM 4G/5G (мгновенный QR)"
                : language === "AR"
                ? "شريحة إنترنت 4G/5G eSIM فورية"
                : "Tourist 4G/5G eSIM (Instant QR Delivery)",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.customItinerary
      ? [
          {
            value: "/custom-itinerary",
            label:
              language === "AZ"
                ? "Fərdi Marşrut Planlayıcı"
                : language === "RU"
                ? "Конструктор индивидуального тура"
                : language === "AR"
                ? "مصمم برنامج السفر الخاص"
                : "Custom Private Itinerary Builder",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.medical
      ? [
          {
            value: "/medical",
            label:
              language === "AZ"
                ? "Naftalan Müalicəvi Turizm & SPA"
                : language === "RU"
                ? "Нафталан: Медтуризм и СПА"
                : language === "AR"
                ? "منتجعات نفطالان العلاجية والسبا"
                : "Naftalan Medical & Wellness Retreats",
          },
        ]
      : []),
  ];

  const [selectedService, setSelectedService] = useState(
    () => (SERVICE_FLAGS.esim ? "/esim" : serviceOptions[0]?.value || "/transfer")
  );

  const tabs: { id: SearchTab; label: string }[] = [
    {
      id: "tours",
      label:
        language === "AZ"
          ? "Turlar"
          : language === "RU"
          ? "Туры"
          : language === "FR"
          ? "Circuits"
          : language === "AR"
          ? "الجولات"
          : language === "DE"
          ? "Touren"
          : "Tours",
    },
    {
      id: "transfer",
      label:
        language === "AZ"
          ? "Transfer"
          : language === "RU"
          ? "Трансфер"
          : language === "FR"
          ? "Transfert"
          : language === "AR"
          ? "التوصيل"
          : language === "DE"
          ? "Transfer"
          : "Airport Transfer",
    },
    {
      id: "services",
      label: SERVICE_FLAGS.visa
        ? language === "AZ"
          ? "e-Viza & eSIM"
          : language === "RU"
          ? "e-Visa и eSIM"
          : language === "FR"
          ? "e-Visa & eSIM"
          : language === "AR"
          ? "التأشيرة و eSIM"
          : language === "DE"
          ? "e-Visum & eSIM"
          : "e-Visa & eSIM"
        : language === "AZ"
        ? "eSIM 4G/5G"
        : language === "RU"
        ? "eSIM 4G/5G"
        : language === "AR"
        ? "شريحة eSIM"
        : "eSIM 4G/5G",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "tours") {
      const el = document.getElementById("tours");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (activeTab === "transfer") {
      router.push(`/transfer?airport=${transferAirport}&vehicle=${transferGroup}`);
      return;
    }
    router.push(selectedService);
  };

  const searchBtnText =
    activeTab === "tours"
      ? language === "AZ"
        ? "AXTAR"
        : language === "RU"
        ? "НАЙТИ"
        : language === "AR"
        ? "بحث"
        : "SEARCH"
      : activeTab === "transfer"
      ? language === "AZ"
        ? "KEÇ"
        : language === "RU"
        ? "ВЫБРАТЬ"
        : language === "AR"
        ? "احجز"
        : "BOOK"
      : language === "AZ"
      ? "DAVAM ET"
      : language === "RU"
      ? "ПЕРЕЙТИ"
      : language === "AR"
      ? "متابعة"
      : "CONTINUE";

  return (
    <div className="relative z-20 -mt-14 sm:-mt-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl rounded-2xl bg-white p-5 sm:p-6 shadow-search-bar border border-sky-100/80">
        {/* Top Row: Compact Category Switcher */}
        <div className="flex flex-wrap items-center gap-2.5 mb-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer border ${
                  isActive
                    ? "bg-cobalt text-white border-cobalt shadow-sm"
                    : "bg-white text-ink-primary border-slate-200 hover:border-cobalt/40 hover:text-cobalt"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bottom Row: Unified Soft Ice-Blue Horizontal Search Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-stretch rounded-xl bg-wash-input overflow-hidden border border-sky-100/70"
        >
          {activeTab === "tours" && (
            <>
              <div className="flex flex-1 items-center gap-3 px-4 py-3.5 min-w-0">
                <MapPin className="h-4 w-4 text-cobalt shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="home-tour-search"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    {language === "AZ"
                      ? "Gediləcək yer"
                      : language === "RU"
                      ? "Направление"
                      : language === "AR"
                      ? "الوجهة"
                      : "Destination"}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="home-tour-search"
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        language === "AZ"
                          ? "Bakı, Şəki, Qobustan, Qəbələ..."
                          : language === "RU"
                          ? "Баку, Шеки, Гобустан, Габала..."
                          : language === "AR"
                          ? "باكو، شيكي، غوبوستان، غابالا..."
                          : "Baku, Sheki, Gobustan, Gabala..."
                      }
                      aria-label={t.search.placeholder}
                      className="w-full bg-transparent text-sm font-medium text-ink-heading placeholder:text-ink-muted/70 focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                        className="text-ink-muted hover:text-ink-heading p-0.5 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="hidden md:block w-px bg-slate-200/80 my-3" aria-hidden="true" />

              <div className="flex items-center gap-3 px-4 py-3.5 md:w-64 border-t md:border-t-0 border-slate-200/70">
                <Compass className="h-4 w-4 text-cobalt shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="home-tour-category"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    {language === "AZ"
                      ? "Tur növü"
                      : language === "RU"
                      ? "Формат"
                      : language === "AR"
                      ? "نوع الجولة"
                      : "Tour Style"}
                  </label>
                  <select
                    id="home-tour-category"
                    value={activeFilter === "Saved" ? "All" : activeFilter}
                    onChange={(e) => setActiveFilter?.(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-ink-heading focus:outline-none cursor-pointer"
                  >
                    <option value="All">{t.search.filterAll}</option>
                    <option value="City">{t.search.filterCity}</option>
                    <option value="Day Trip">{t.search.filterDayTrip}</option>
                    <option value="Overnight">{t.search.filterOvernight}</option>
                    <option value="Adventure">{t.search.filterAdventure}</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {activeTab === "transfer" && (
            <>
              <div className="flex flex-1 items-center gap-3 px-4 py-3.5 min-w-0">
                <Car className="h-4 w-4 text-cobalt shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="home-transfer-airport"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    {language === "AZ"
                      ? "Hava Limanı"
                      : language === "RU"
                      ? "Аэропорт прибытия"
                      : language === "AR"
                      ? "مطار الوصول"
                      : "Arrival Airport"}
                  </label>
                  <select
                    id="home-transfer-airport"
                    value={transferAirport}
                    onChange={(e) => setTransferAirport(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-ink-heading focus:outline-none cursor-pointer"
                  >
                    <option value="GYD">Baku — Heydar Aliyev Intl (GYD)</option>
                    <option value="GJA">Ganja International Airport (GJA)</option>
                    <option value="NAJ">Nakhchivan Airport (NAJ)</option>
                  </select>
                </div>
              </div>

              <div className="hidden md:block w-px bg-slate-200/80 my-3" aria-hidden="true" />

              <div className="flex items-center gap-3 px-4 py-3.5 md:w-64 border-t md:border-t-0 border-slate-200/70">
                <Users className="h-4 w-4 text-cobalt shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="home-transfer-group"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    {language === "AZ"
                      ? "Sərnişin & Nəqliyyat"
                      : language === "RU"
                      ? "Класс авто"
                      : language === "AR"
                      ? "نوع السيارة"
                      : "Vehicle Class"}
                  </label>
                  <select
                    id="home-transfer-group"
                    value={transferGroup}
                    onChange={(e) => setTransferGroup(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-ink-heading focus:outline-none cursor-pointer"
                  >
                    <option value="sedan">1–3 Guests · Comfort Sedan</option>
                    <option value="vclass">4–6 Guests · Mercedes V-Class</option>
                    <option value="sprinter">7+ Guests · VIP Sprinter</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {activeTab === "services" && (
            <>
              <div className="flex flex-1 items-center gap-3 px-4 py-3.5 min-w-0">
                <FileCheck2 className="h-4 w-4 text-cobalt shrink-0" />
                <div className="flex-1 min-w-0">
                  <label
                    htmlFor="home-service-select"
                    className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted"
                  >
                    {language === "AZ"
                      ? "Səyahət Xidməti"
                      : language === "RU"
                      ? "Выберите услугу"
                      : language === "AR"
                      ? "اختر الخدمة"
                      : "Travel Essential"}
                  </label>
                  <select
                    id="home-service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium text-ink-heading focus:outline-none cursor-pointer"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="hidden md:block w-px bg-slate-200/80 my-3" aria-hidden="true" />

              <div className="flex items-center gap-3 px-4 py-3.5 md:w-64 border-t md:border-t-0 border-slate-200/70">
                <Sparkles className="h-4 w-4 text-sun-warm shrink-0" />
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    {language === "AZ"
                      ? "Dəstək"
                      : language === "RU"
                      ? "Поддержка"
                      : language === "AR"
                      ? "الدعم"
                      : "Concierge"}
                  </span>
                  <span className="block text-sm font-medium text-ink-heading truncate">
                    {language === "AZ"
                      ? "24/7 Bakı Ofis Dəstəyi"
                      : language === "RU"
                      ? "24/7 Поддержка в Баку"
                      : language === "AR"
                      ? "دعم محلي 24/7 في باكو"
                      : "24/7 Local Baku Desk"}
                  </span>
                </div>
              </div>
            </>
          )}

          {/* Primary Golden-Yellow CTA */}
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-sun hover:bg-sun-hover text-brand-950 font-bold text-xs sm:text-sm tracking-wider px-8 py-4 md:py-0 md:min-w-[156px] transition-colors duration-150 cursor-pointer shrink-0"
          >
            {activeTab === "tours" ? (
              <Search className="h-4 w-4 stroke-[2.5]" />
            ) : (
              <ArrowRight className="h-4 w-4 stroke-[2.5] rtl:rotate-180" />
            )}
            <span>{searchBtnText}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
