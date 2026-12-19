"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Shield,
  ChevronDown,
  LogOut,
  Bookmark,
  FileText,
  Car,
  Compass,
  Menu,
  X,
  Wifi,
  HeartPulse,
  Briefcase,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { LanguageSelector } from "@/components/LanguageSelector";
import { CurrencySelector } from "@/components/CurrencySelector";
import { BrandLogo } from "@/components/BrandLogo";
import { CURRENT_BRAND } from "@/lib/brand";
import { SERVICE_FLAGS } from "@/lib/service-flags";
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
  shareCopied?: boolean;
  handleCopyLink?: () => void;
}

export const HomeNavbar: React.FC<HomeNavbarProps> = ({
  currentUser,
  authChecking,
  setIsAuthOpen,
  setAuthMode,
  handleLogout,
  savedTourIds = [],
  setActiveFilter,
  isScrolled,
}) => {
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { language, t, isRtl } = useLanguage();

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

  const servicesLabel =
    language === "AZ"
      ? "Xidmətlər"
      : language === "RU"
      ? "Услуги"
      : language === "FR"
      ? "Services"
      : language === "AR"
      ? "الخدمات"
      : language === "DE"
      ? "Services"
      : "Services";

  const signUpLabel =
    language === "AZ"
      ? "Qeydiyyat"
      : language === "RU"
      ? "Регистрация"
      : language === "FR"
      ? "S'inscrire"
      : language === "AR"
      ? "إنشاء حساب"
      : language === "DE"
      ? "Registrieren"
      : "Sign Up";

  const serviceItems = [
    {
      enabled: SERVICE_FLAGS.visa,
      href: "/visa",
      icon: FileText,
      iconTone: "bg-emerald-50 text-emerald-600",
      title: t.nav.evisa,
      badge: t.nav.fastBadge || "3h",
      desc:
        language === "AZ"
          ? "Rəsmi ASAN Elektron Viza"
          : language === "RU"
          ? "Официальная виза ASAN за 3 часа"
          : language === "AR"
          ? "تأشيرة ASAN الرسمية خلال 3 ساعات"
          : "Official ASAN 3-hour electronic visa",
    },
    {
      enabled: SERVICE_FLAGS.transfer,
      href: "/transfer",
      icon: Car,
      iconTone: "bg-sky-50 text-sky-600",
      title: t.nav.transfer,
      badge: "24/7 VIP",
      desc:
        language === "AZ"
          ? "GYD Hava Limanı transferi"
          : language === "RU"
          ? "Трансфер из аэропорта Баку GYD"
          : language === "AR"
          ? "توصيل مطار باكو على مدار الساعة"
          : "Baku GYD Airport private pickup",
    },
    {
      enabled: SERVICE_FLAGS.esim,
      href: "/esim",
      icon: Wifi,
      iconTone: "bg-purple-50 text-purple-600",
      title:
        language === "AZ"
          ? "eSIM Mobil İnternet"
          : language === "RU"
          ? "eSIM Интернет"
          : language === "AR"
          ? "شريحة إنترنت eSIM"
          : "Tourist eSIM Internet",
      badge: "4G/5G",
      desc:
        language === "AZ"
          ? "Ani QR kod aktivasiyası"
          : language === "RU"
          ? "Мгновенная активация по QR"
          : language === "AR"
          ? "تفعيل فوري عبر رمز QR"
          : "High-speed tourist data, instant QR",
    },
    {
      enabled: SERVICE_FLAGS.customItinerary,
      href: "/custom-itinerary",
      icon: Compass,
      iconTone: "bg-amber-50 text-amber-600",
      title:
        language === "AZ"
          ? "Fərdi Tur Planlayıcı"
          : language === "RU"
          ? "Конструктор Туров"
          : language === "AR"
          ? "تصميم برنامج خاص"
          : "Custom Tour Planner",
      badge: language === "AZ" ? "Fərdi" : language === "RU" ? "VIP" : "Private",
      desc:
        language === "AZ"
          ? "Fərdi səyahət marşrutu qurun"
          : language === "RU"
          ? "Индивидуальный маршрут под ключ"
          : language === "AR"
          ? "صمم برنامجك السياحي الخاص"
          : "Tailor-made private Caucasus itineraries",
    },
    {
      enabled: SERVICE_FLAGS.medical,
      href: "/medical",
      icon: HeartPulse,
      iconTone: "bg-rose-50 text-rose-600",
      title:
        language === "AZ"
          ? "Müalicəvi Turizm & Naftalan"
          : language === "RU"
          ? "Медицинский Туризм и СПА"
          : language === "AR"
          ? "السياحة العلاجية ونفطالان"
          : "Medical Tourism & Naftalan",
      badge: "SPA",
      desc:
        language === "AZ"
          ? "Naftalan sanatoriya və istirahət"
          : language === "RU"
          ? "Лечебная нефть и санатории"
          : language === "AR"
          ? "حمامات نفطالان ومصحات الاستشفاء"
          : "Naftalan thermal baths & wellness resorts",
    },
    {
      enabled: SERVICE_FLAGS.mice,
      href: "/mice",
      icon: Briefcase,
      iconTone: "bg-blue-50 text-cobalt",
      title:
        language === "AZ"
          ? "MICE & Korporativ"
          : language === "RU"
          ? "MICE и Корпоративы"
          : language === "AR"
          ? "سياحة المؤتمرات والشركات"
          : "MICE & Corporate Events",
      badge: "B2B",
      desc:
        language === "AZ"
          ? "Konfranslar və qrup logistikası"
          : language === "RU"
          ? "Конференции и деловые туры"
          : language === "AR"
          ? "تنظيم المؤتمرات وفعاليات الشركات"
          : "Conferences, retreats & group travel",
    },
  ].filter((srv) => srv.enabled);

  return (
    <header
      dir={isRtl ? "rtl" : "ltr"}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex h-20 items-center justify-between gap-4">
        {/* Left: Clean Brand Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label={`${CURRENT_BRAND.name} — Discover Azerbaijan`}
        >
          <BrandLogo variant="dark" showTagline={false} />
        </Link>

        {/* Center: Minimalist 4-Item Navigation */}
        <nav className="hidden lg:flex items-center gap-9">
          <Link
            href="#tours"
            className="text-sm font-medium text-cobalt hover:text-cobalt-hover transition-colors whitespace-nowrap"
          >
            {t.nav.tours}
          </Link>
          <Link
            href="#destinations"
            className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors whitespace-nowrap"
          >
            {t.nav.destinations}
          </Link>

          <div
            id="services-dropdown-container"
            className="relative"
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
              className="flex items-center gap-1.5 text-sm font-medium text-ink-primary hover:text-cobalt transition-colors cursor-pointer whitespace-nowrap py-2"
              aria-expanded={servicesDropdownOpen}
            >
              <span>{servicesLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                  servicesDropdownOpen ? "rotate-180 text-cobalt" : ""
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div
                className="absolute start-1/2 -translate-x-1/2 top-full pt-2 w-[360px] z-50"
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                <div className="rounded-2xl p-2.5 shadow-search-bar bg-white border border-slate-100 space-y-1">
                  {serviceItems.map((srv) => {
                    const Icon = srv.icon;
                    return (
                      <Link
                        key={srv.href}
                        href={srv.href}
                        onClick={closeServicesDropdown}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-wash-input transition-colors group"
                      >
                        <div className={`p-2 rounded-xl shrink-0 ${srv.iconTone}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-ink-heading group-hover:text-cobalt transition-colors">
                              {srv.title}
                            </span>
                            <span className="rounded-full bg-slate-100 text-ink-muted px-2 py-0.5 text-[10px] font-medium">
                              {srv.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                            {srv.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="#about"
            className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors whitespace-nowrap"
          >
            {t.nav.about}
          </Link>
        </nav>

        {/* Right: Clean Auth + Compact Selectors */}
        <div suppressHydrationWarning className="flex items-center gap-2 sm:gap-3 shrink-0">
          {currentUser ? (
            <div id="user-dropdown-container" className="relative shrink-0">
              <button
                type="button"
                onClick={() => setUserDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full py-1 px-2.5 border border-slate-200 bg-white/80 hover:bg-white transition-colors cursor-pointer"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cobalt text-xs font-bold text-white shrink-0">
                  {currentUser.name
                    ? currentUser.name.charAt(0).toUpperCase()
                    : currentUser.email.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-medium text-ink-heading max-w-[100px] truncate hidden md:inline">
                  {currentUser.name || currentUser.email.split("@")[0]}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-ink-muted shrink-0" />
              </button>

              {userDropdownOpen && (
                <div className="absolute end-0 top-full mt-2 w-56 rounded-2xl p-2 bg-white border border-slate-100 shadow-search-bar z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1">
                    <p className="text-xs font-semibold text-ink-heading truncate">
                      {currentUser.name || "Traveler"}
                    </p>
                    <p className="text-[11px] text-ink-muted truncate">{currentUser.email}</p>
                  </div>

                  {currentUser.role === "admin" && (
                    <Link
                      href="/admin"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-cobalt hover:bg-cobalt-hover transition-colors mb-1"
                    >
                      <Shield className="h-3.5 w-3.5 text-sun" />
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
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium text-ink-primary hover:bg-wash-input transition-colors cursor-pointer text-start"
                  >
                    <span className="flex items-center gap-2">
                      <Bookmark className="h-3.5 w-3.5 text-cobalt" />
                      {t.nav.saved}
                    </span>
                    {savedTourIds.length > 0 && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-wash-sky text-cobalt">
                        {savedTourIds.length}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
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
            <div className="hidden sm:block h-8 w-20 rounded-full bg-white/50 animate-pulse shrink-0" />
          ) : (
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setIsAuthOpen(true);
                }}
                className="text-sm font-medium text-ink-primary hover:text-cobalt transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.nav.signIn}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setIsAuthOpen(true);
                }}
                className="rounded-lg border border-ink-primary/25 bg-white/70 hover:bg-white hover:border-cobalt text-ink-heading hover:text-cobalt px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {signUpLabel}
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <CurrencySelector variant="light" className="hidden md:block" />
            <LanguageSelector variant="light" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex lg:hidden items-center justify-center h-9 w-9 rounded-full text-ink-heading hover:bg-white/70 transition-colors cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          suppressHydrationWarning
          dir={isRtl ? "rtl" : "ltr"}
          className="lg:hidden border-t border-slate-100 px-4 py-5 space-y-4 bg-white shadow-search-bar max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="grid grid-cols-1 gap-1.5">
            {serviceItems.map((srv) => {
              const Icon = srv.icon;
              return (
                <Link
                  key={srv.href}
                  href={srv.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-wash-input/70 hover:bg-wash-sky transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1.5 rounded-lg ${srv.iconTone}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-ink-heading">{srv.title}</span>
                  </div>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold bg-white text-ink-muted border border-slate-100">
                    {srv.badge}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
            {[
              { label: t.nav.tours, href: "#tours" },
              { label: t.nav.destinations, href: "#destinations" },
              { label: t.nav.about, href: "#about" },
              { label: t.nav.faq, href: "#faq" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2 text-sm font-medium text-ink-primary hover:text-cobalt bg-slate-50 rounded-xl transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <CurrencySelector variant="light" />
            {!currentUser && !authChecking ? (
              <div className="flex items-center gap-2 flex-1 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    setIsAuthOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-ink-heading bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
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
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-cobalt hover:bg-cobalt-hover text-white transition-colors cursor-pointer"
                >
                  {signUpLabel}
                </button>
              </div>
            ) : currentUser ? (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-red-600 bg-red-50 cursor-pointer"
              >
                {t.nav.logout}
              </button>
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
};
