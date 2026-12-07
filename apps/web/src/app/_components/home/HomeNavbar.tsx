"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Shield, ChevronDown, LogOut, Bookmark, FileText, Car,
  Compass, Menu, X, Heart, Wifi, HeartPulse, Briefcase
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LanguageSelector } from "@/components/LanguageSelector";
import { CurrencySelector } from "@/components/CurrencySelector";
import { BrandLogo } from "@/components/BrandLogo";
import { CURRENT_BRAND } from "@/lib/brand";
import type { AuthUser } from "@/components/AuthModal";

interface HomeNavbarProps {
  currentUser: AuthUser | null;
  authChecking: boolean;
  setIsAuthOpen: (open: boolean) => void;
  setAuthMode: (mode: "login" | "signup") => void;
  handleLogout: () => void;
  savedCount?: number;
  savedTourIds?: string[];
  setActiveFilter?: (f: string) => void;
  isScrolled: boolean;
  shareCopied: boolean;
  handleCopyLink: () => void;
}

export const HomeNavbar: React.FC<HomeNavbarProps> = ({
  currentUser,
  authChecking,
  setIsAuthOpen,
  setAuthMode,
  handleLogout,
  savedCount = 0,
  savedTourIds = [],
  setActiveFilter,
  isScrolled,
  shareCopied,
  handleCopyLink,
}) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted] = useState(true);

  // Hover grace period to eliminate hover jitter/flickering
  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleServicesMouseEnter = () => {
    if (servicesTimeoutRef.current) {
      clearTimeout(servicesTimeoutRef.current);
      servicesTimeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const handleServicesMouseLeave = () => {
    if (servicesTimeoutRef.current) {
      clearTimeout(servicesTimeoutRef.current);
    }
    servicesTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  const closeServicesDropdown = () => {
    if (servicesTimeoutRef.current) {
      clearTimeout(servicesTimeoutRef.current);
      servicesTimeoutRef.current = null;
    }
    setServicesDropdownOpen(false);
  };

  useEffect(() => {
    return () => {
      if (servicesTimeoutRef.current) {
        clearTimeout(servicesTimeoutRef.current);
      }
    };
  }, []);
  const { language, t, isRtl } = useLanguage();

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-800/95 backdrop-blur-xl shadow-lg border-b border-white/10"
          : "bg-brand-800 border-b border-transparent shadow-none"
      }`}
    >
      <div className="container-section flex h-16 items-center justify-between gap-3 relative z-20">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${CURRENT_BRAND.name} — Discover Azerbaijan`}>
          <BrandLogo variant="header" />
        </Link>

        <nav className="hidden xl:flex items-center gap-3 min-w-0 flex-1 justify-center">
          <div
            id="services-dropdown-container"
            className="relative shrink-0"
            onMouseEnter={handleServicesMouseEnter}
            onMouseLeave={handleServicesMouseLeave}
          >
            <button
              type="button"
              onClick={() => {
                if (servicesTimeoutRef.current) {
                  clearTimeout(servicesTimeoutRef.current);
                  servicesTimeoutRef.current = null;
                }
                setServicesDropdownOpen((prev) => !prev);
              }}
              className={`flex items-center gap-1.5 text-xs font-bold transition-colors duration-150 cursor-pointer py-1.5 px-3 rounded-full border whitespace-nowrap shrink-0 ${
                servicesDropdownOpen
                  ? "bg-accent-400 text-brand-900 border-accent-300 ring-2 ring-accent-400/30"
                  : "bg-white/10 hover:bg-white/20 text-white border-white/20 hover:border-accent-400/60"
              }`}
              aria-expanded={servicesDropdownOpen}
            >
              <span>
                {language === "AZ"
                  ? "Xidmətlər"
                  : language === "RU"
                  ? "Услуги"
                  : language === "FR"
                  ? "Services"
                  : language === "AR"
                  ? "الخدمات"
                  : language === "DE"
                  ? "Services"
                  : "Services"}
              </span>
              <span className={`text-[9px] font-black rounded-full px-1.5 py-0.5 leading-none shrink-0 border ${
                servicesDropdownOpen
                  ? "bg-brand-900 text-accent-300 border-transparent"
                  : "bg-accent-400/20 text-accent-300 border-accent-400/30"
              }`}>
                6
              </span>
              <ChevronDown
                className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
                  servicesDropdownOpen ? "rotate-180 text-brand-900" : "text-white/70"
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div
                className="absolute start-0 top-full pt-2 w-[350px] sm:w-[370px] z-50 max-h-[calc(100vh-5rem)] overflow-y-auto"
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                <div className="rounded-2xl p-2.5 shadow-xl bg-brand-900 border border-white/10 space-y-1">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1 flex items-center justify-between">
                    <span>
                      {language === "AZ"
                        ? "Səyahət Xidmətləri"
                        : language === "RU"
                        ? "Туристические Услуги"
                        : language === "FR"
                        ? "Services Touristiques"
                        : language === "AR"
                        ? "خدمات السفر"
                        : language === "DE"
                        ? "Reise-Services"
                        : "Travel Services"}
                    </span>
                    <span className="text-[9px] text-accent-400 font-semibold">6 Services</span>
                  </div>

                  <Link
                    href="/esim"
                    onClick={closeServicesDropdown}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-400 shrink-0">
                      <Wifi className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">
                          {language === "AZ" ? "eSIM Mobil İnternet" : language === "RU" ? "eSIM Интернет" : language === "FR" ? "eSIM Internet" : language === "AR" ? "شريحة إنترنت eSIM" : language === "DE" ? "eSIM Internet" : "Tourist eSIM Internet"}
                        </span>
                        <span className="rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 px-1.5 py-0.5 text-[9px] font-semibold">
                          4G/5G
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {language === "AZ"
                          ? "Sürətli internet, ani QR kod aktivasiyası"
                          : language === "RU"
                          ? "Высокоскоростной интернет, мгновенный QR"
                          : language === "FR"
                          ? "Internet 4G/5G, activation QR immédiate"
                          : language === "AR"
                          ? "إنترنت 4G/5G فائق السرعة مع رمز QR فوري"
                          : language === "DE"
                          ? "Highspeed 4G/5G, sofortige QR-Aktivierung"
                          : "High-speed 4G/5G tourist data, instant QR"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/visa"
                    onClick={closeServicesDropdown}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">
                          {t.nav.evisa}
                        </span>
                        <span className="rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 text-[9px] font-semibold">
                          {t.nav.fastBadge || "3h"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {language === "AZ"
                          ? "Rəsmi ASAN Elektron Viza"
                          : language === "RU"
                          ? "Официальная виза ASAN за 3 часа"
                          : language === "FR"
                          ? "e-Visa officiel ASAN en 3h"
                          : language === "AR"
                          ? "تأشيرة ASAN الرسمية خلال 3 ساعات"
                          : language === "DE"
                          ? "Offizielles ASAN e-Visum in 3 Std."
                          : "Official ASAN 3-hour electronic visa"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/transfer"
                    onClick={closeServicesDropdown}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-400 shrink-0">
                      <Car className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">
                          {t.nav.transfer}
                        </span>
                        <span className="rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 px-1.5 py-0.5 text-[9px] font-semibold">
                          24/7 VIP
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {language === "AZ"
                          ? "GYD Hava Limanı transferi · Qadın sürücü seçimi"
                          : language === "RU"
                          ? "Трансфер из GYD · Женщина-водитель"
                          : language === "FR"
                          ? "Transfert aéroport GYD · Option chauffeuse"
                          : language === "AR"
                          ? "توصيل مطار باكو · خيار سائقة أنثى"
                          : language === "DE"
                          ? "Baku GYD Transfer · Chauffeurin"
                          : "Baku GYD Airport pickup · Female chauffeur"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/custom-itinerary"
                    onClick={closeServicesDropdown}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-accent-500/15 border border-accent-500/30 text-accent-400 shrink-0">
                      <Compass className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">
                          {language === "AZ"
                            ? "Fərdi Tur Planlayıcı"
                            : language === "RU"
                            ? "Конструктор Туров"
                            : language === "FR"
                            ? "Circuit Sur-Mesure"
                            : language === "AR"
                            ? "تصميم برنامج خاص"
                            : language === "DE"
                            ? "Individueller Reiseplaner"
                            : "Custom Tour Planner"}
                        </span>
                        <span className="rounded bg-accent-500/20 text-accent-300 border border-accent-500/30 px-1.5 py-0.5 text-[9px] font-semibold">
                          {language === "AZ"
                            ? "Fərdi"
                            : language === "RU"
                            ? "Под ключ"
                            : language === "FR"
                            ? "Sur-Mesure"
                            : language === "AR"
                            ? "خاص"
                            : language === "DE"
                            ? "Individuell"
                            : "Private"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {language === "AZ"
                          ? "Fərdi səyahət marşrutu qurun"
                          : language === "RU"
                          ? "Индивидуальный маршрут под ключ"
                          : language === "FR"
                          ? "Votre voyage personnalisé en Azerbaïdjan"
                          : language === "AR"
                          ? "صمم برنامجك السياحي الخاص"
                          : language === "DE"
                          ? "Maßgeschneiderte Reise durch Aserbaidschan"
                          : "Tailor-made private Caucasus itineraries"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/medical"
                    onClick={closeServicesDropdown}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-400 shrink-0">
                      <HeartPulse className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">
                          {language === "AZ"
                            ? "Müalicəvi Turizm & Naftalan"
                            : language === "RU"
                            ? "Медицинский Туризм и СПА"
                            : language === "FR"
                            ? "Tourisme Médical & Spa"
                            : language === "AR"
                            ? "السياحة العلاجية ونفطالان"
                            : language === "DE"
                            ? "Medizintourismus & Kur"
                            : "Medical Tourism & SPA"}
                        </span>
                        <span className="rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 px-1.5 py-0.5 text-[9px] font-semibold">
                          {language === "AZ"
                            ? "Sağlamlıq"
                            : language === "RU"
                            ? "СПА и отдых"
                            : language === "FR"
                            ? "Bien-être"
                            : language === "AR"
                            ? "صحة واستجمام"
                            : language === "DE"
                            ? "Wellness"
                            : "Wellness & SPA"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {language === "AZ"
                          ? "Naftalan neft vannaları və sanatoriya istirahəti"
                          : language === "RU"
                          ? "Лечебная нафталановая нефть и санатории"
                          : language === "FR"
                          ? "Bains de pétrole de Naftalan et séjours bien-être"
                          : language === "AR"
                          ? "حمامات نفط نفطالان ومصحات الاستشفاء"
                          : language === "DE"
                          ? "Naftalan Heilölbäder & Sanatorien"
                          : "Naftalan crude oil baths & sanatorium retreats"}
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/mice"
                    onClick={closeServicesDropdown}
                    className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 shrink-0">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white group-hover:text-accent-400 transition-colors">
                          {language === "AZ"
                            ? "MICE & Korporativ Tədbirlər"
                            : language === "RU"
                            ? "MICE и Корпоративы"
                            : language === "FR"
                            ? "MICE & Événements Pro"
                            : language === "AR"
                            ? "سياحة المؤتمرات والشركات"
                            : language === "DE"
                            ? "MICE & Firmenevents"
                            : "MICE & Corporate Events"}
                        </span>
                        <span className="rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 px-1.5 py-0.5 text-[9px] font-semibold">
                          {language === "AZ"
                            ? "B2B Qrup"
                            : language === "AR"
                            ? "وفود B2B"
                            : "B2B"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                        {language === "AZ"
                          ? "Konfranslar, şirkət səfərləri və qrup logistikası"
                          : language === "RU"
                          ? "Конференции, деловой туризм и трансферы"
                          : language === "FR"
                          ? "Séminaires d'entreprise et congrès à Bakou"
                          : language === "AR"
                          ? "تنظيم المؤتمرات وفعاليات الشركات والوفود"
                          : language === "DE"
                          ? "Kongresse, Tagungen und Firmenevents in Baku"
                          : "Conferences, team retreats & corporate travel"}
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

            {[
              { label: t.nav.tours, href: "#tours" },
              { label: t.nav.destinations, href: "#destinations" },
              { label: t.nav.about, href: "#about" },
              { label: t.nav.reviews, href: "#reviews" },
              { label: t.nav.faq, href: "#faq" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side — always shrink-0 so controls stay visible */}
          <div suppressHydrationWarning className="flex items-center gap-1.5 sm:gap-2 relative shrink-0">
            {/* Interactive Language & Currency Selectors (Always accessible in header on mobile and desktop) */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <LanguageSelector variant="dark" />
              <CurrencySelector variant="dark" />
            </div>

            {/* Saved Tours quick button in Navbar */}
            <button
              onClick={() => {
                setActiveFilter?.("Saved");
                const el = document.getElementById("tours");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              title={t.nav.saved}
            >
              <div className="relative flex items-center justify-center">
                <Heart
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    savedTourIds.length > 0 ? "fill-accent-500 text-accent-500" : "text-white/80"
                  }`}
                />
                {savedTourIds.length > 0 && (
                  <span className="absolute -top-1.5 -end-2 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-accent-500 text-brand-900 text-[9px] font-bold px-0.5 shadow-sm">
                    {savedTourIds.length}
                  </span>
                )}
              </div>
              <span className="hidden 2xl:inline">{t.nav.saved}</span>
            </button>

            {!mounted ? (
              <div className="hidden sm:block h-8 w-24 rounded-full bg-white/5 shrink-0" />
            ) : currentUser ? (
              <div id="user-dropdown-container" className="relative shrink-0 animate-fade-in">
                <button
                  onClick={() => {
                    setUserDropdownOpen((prev) => !prev);
                  }}
                  className="flex items-center gap-2 rounded-full py-1.5 px-3 border border-accent-500/40 transition-colors hover:bg-white/10 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white shadow-sm shrink-0">
                    {currentUser.name
                      ? currentUser.name.charAt(0).toUpperCase()
                      : currentUser.email.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-white max-w-[120px] truncate hidden md:inline">
                    {currentUser.name || currentUser.email.split("@")[0]}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-white/70 shrink-0" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute end-0 top-full mt-2 w-56 rounded-2xl p-2 bg-surface-sky border border-sky-100 shadow-xl z-50 animate-fade-in">
                    <div className="px-3 py-2 border-b border-slate-200/80 mb-1">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {currentUser.name || "Traveler"}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        {currentUser.email}
                      </p>
                    </div>

                    {currentUser.role === "admin" && (
                      <Link
                        href="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-brand-800 hover:bg-brand-700 transition-colors mb-1 shadow-sm"
                      >
                        <Shield className="h-3.5 w-3.5 text-accent-500" />
                        {t.nav.adminPortal}
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        setActiveFilter?.("Saved");
                        const el = document.getElementById("tours");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-slate-700 hover:bg-black/5 transition-colors cursor-pointer text-start"
                    >
                      <span className="flex items-center gap-2">
                        <Bookmark className="h-3.5 w-3.5 text-accent-500" />
                        {t.nav.saved}
                      </span>
                      {savedTourIds.length > 0 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-100 text-amber-800">
                          {savedTourIds.length}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-red-600 hover:bg-red-50 transition-colors mt-1 cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      {t.nav.logout}
                    </button>
                  </div>
                )}
              </div>
            ) : authChecking ? (
              <div className="hidden sm:block h-8 w-24 rounded-full bg-white/5 animate-pulse shrink-0" />
            ) : (
              <div className="flex items-center gap-2 sm:gap-3 shrink-0 animate-fade-in">
                <button
                  onClick={() => {
                    setAuthMode("login");
                    setIsAuthOpen(true);
                  }}
                  className="hidden md:inline-block text-xs sm:text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t.nav.signIn}
                </button>
                <button
                  onClick={() => {
                    setAuthMode("signup");
                    setIsAuthOpen(true);
                  }}
                  className="hidden sm:inline-block rounded-full bg-accent-500 hover:bg-accent-400 text-brand-900 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {language === "AZ"
                    ? "Qeydiyyat"
                    : language === "RU"
                    ? "Регистрация"
                    : language === "FR"
                    ? "S'inscrire"
                    : language === "AR"
                    ? "إنشاء حساب"
                    : language === "DE"
                    ? "Registrieren"
                    : "Sign Up"}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex xl:hidden items-center justify-center h-8 w-8 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div suppressHydrationWarning dir={isRtl ? "rtl" : "ltr"} className="xl:hidden border-t border-white/10 px-4 py-4 space-y-3 bg-brand-800 animate-fade-in shadow-xl">
            <div className="flex flex-col space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-accent-400 px-1 pt-1 pb-1 flex items-center justify-between">
                <span>
                  {language === "AZ"
                    ? "Səyahət Xidmətləri"
                    : language === "RU"
                    ? "Туристические Услуги"
                    : language === "FR"
                    ? "Services Touristiques"
                    : language === "AR"
                    ? "خدمات السفر"
                    : language === "DE"
                    ? "Reise-Services"
                    : "Travel Services"}
                </span>
                <span className="text-[9px] text-accent-300 font-bold bg-accent-400/20 px-1.5 py-0.5 rounded-full border border-accent-400/30">
                  6 Services
                </span>
              </div>

              <Link
                href="/esim"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm mt-2 bg-brand-700 hover:bg-brand-600 text-white transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Wifi className="h-4 w-4" />
                  <span>
                    {language === "AZ"
                      ? "eSIM Mobil İnternet"
                      : language === "RU"
                      ? "eSIM Интернет"
                      : "Tourist eSIM Internet"}
                  </span>
                </div>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-white/20 text-white">
                  4G/5G
                </span>
              </Link>

              <Link
                href="/visa"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm mt-1 bg-accent-500 text-brand-900 hover:bg-accent-400 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>{t.nav.evisa}</span>
                </div>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-brand-900 text-accent-400">
                  {t.nav.fastBadge}
                </span>
              </Link>

              <Link
                href="/transfer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm mt-1 bg-sky-600 hover:bg-sky-700 text-white transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Car className="h-4 w-4" />
                  <span>{t.nav.transfer}</span>
                </div>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white">
                  GYD · GJA · NAJ
                </span>
              </Link>

              <Link
                href="/custom-itinerary"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm mt-1 bg-accent-400 hover:bg-accent-300 text-brand-900 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-brand-900" />
                  <span>
                    {language === "AZ"
                      ? "Xüsusi Tur Planlayıcı"
                      : language === "RU"
                      ? "Индивидуальный Тур"
                      : "Custom Tour Planner"}
                  </span>
                </div>
                <span className="rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wider bg-brand-900 text-accent-400">
                  Interactive
                </span>
              </Link>

              <div className="grid grid-cols-2 gap-2 mt-1">
                <Link
                  href="/medical"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white transition-colors text-center"
                >
                  <HeartPulse className="h-3.5 w-3.5 text-rose-400 shrink-0" />
                  <span>{language === "AZ" ? "Tibbi Turizm" : language === "RU" ? "Медтуризм" : "Medical & SPA"}</span>
                </Link>
                <Link
                  href="/mice"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white transition-colors text-center"
                >
                  <Briefcase className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                  <span>{language === "AZ" ? "MICE Korporativ" : language === "RU" ? "MICE Бизнес" : "MICE"}</span>
                </Link>
              </div>

              <div className="pt-3 border-t border-white/10 mt-3 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 pb-1">
                  {language === "AZ" ? "Səhifələr" : language === "RU" ? "Разделы" : "Explore"}
                </div>
                {[
                  { label: t.nav.tours, href: "#tours" },
                  { label: t.nav.destinations, href: "#destinations" },
                  { label: t.nav.about, href: "#about" },
                  { label: t.nav.reviews, href: "#reviews" },
                  { label: t.nav.faq, href: "#faq" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-colors block"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              {currentUser ? (
                <div className="pt-3 border-t border-white/10 mt-2 flex items-center justify-between animate-fade-in">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-white shadow-sm shrink-0">
                      {currentUser.name
                        ? currentUser.name.charAt(0).toUpperCase()
                        : currentUser.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col text-start leading-none max-w-[170px]">
                      <span className="text-xs font-bold text-white truncate">
                        {currentUser.name || "Traveler"}
                      </span>
                      <span className="text-[10px] text-white/60 truncate mt-0.5">
                        {currentUser.email}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-red-300 hover:text-white bg-red-500/20 hover:bg-red-500/30 transition-colors cursor-pointer"
                  >
                    {t.nav.logout}
                  </button>
                </div>
              ) : !authChecking ? (
                <div className="pt-3 border-t border-white/10 mt-2 flex gap-2 animate-fade-in">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setIsAuthOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/20 transition-colors text-center cursor-pointer"
                  >
                    {t.nav.signIn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signup");
                      setIsAuthOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 rounded-xl text-xs font-bold bg-accent-500 hover:bg-accent-400 text-brand-900 transition-colors text-center cursor-pointer"
                  >
                    {language === "AZ"
                      ? "Qeydiyyat"
                      : language === "RU"
                      ? "Регистрация"
                      : language === "FR"
                      ? "S'inscrire"
                      : language === "AR"
                      ? "إنشاء حساب"
                      : language === "DE"
                      ? "Registrieren"
                      : "Sign Up"}
                  </button>
                </div>
              ) : null}

            </div>
          </div>
        )}
      </header>
  );
};
