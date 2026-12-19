"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { Cookie, X } from "lucide-react";

interface CookieDictionary {
  title: string;
  description: string;
  acceptAll: string;
  essentialOnly: string;
  learnMore: string;
}

const COOKIE_TEXTS: Record<string, CookieDictionary> = {
  EN: {
    title: "Privacy & Cookie Preferences",
    description:
      "We use cookies to enhance your travel booking experience, deliver secure payment processing, and analyze website traffic in compliance with GDPR and international data standards.",
    acceptAll: "Accept All Cookies",
    essentialOnly: "Essential Only",
    learnMore: "Privacy Policy",
  },
  AZ: {
    title: "Məxfilik və Çərəz (Cookie) Tənzimləmələri",
    description:
      "Sizə təhlükəsiz ödəniş, rahat səyahət rezervasiyası və beynəlxalq GDPR standartlarına uyğun xidmət təqdim etmək üçün çərəzlərdən istifadə edirik.",
    acceptAll: "Hamısını Qəbul Et",
    essentialOnly: "Yalnız Vacib Olanlar",
    learnMore: "Məxfilik Siyasəti",
  },
  RU: {
    title: "Конфиденциальность и Cookies",
    description:
      "Мы используем файлы cookie для улучшения бронирования, безопасной оплаты и анализа трафика в соответствии с международными стандартами GDPR.",
    acceptAll: "Принять все",
    essentialOnly: "Только необходимые",
    learnMore: "Политика конфиденциальности",
  },
  FR: {
    title: "Préférences de Confidentialité et Cookies",
    description:
      "Nous utilisons des cookies pour améliorer votre expérience de réservation, sécuriser les paiements et analyser le trafic conformément au RGPD.",
    acceptAll: "Tout Accepter",
    essentialOnly: "Essentiels Uniquement",
    learnMore: "Politique de confidentialité",
  },
  AR: {
    title: "تفضيلات الخصوصية وملفات تعريف الارتباط",
    description:
      "نستخدم ملفات تعريف الارتباط لتحسين تجربة الحجز ومعالجة المدفوعات الآمنة بما يتوافق مع معايير اللائحة العامة لحماية البيانات (GDPR).",
    acceptAll: "قبول جميع الملفات",
    essentialOnly: "الأساسية فقط",
    learnMore: "سياسة الخصوصية",
  },
  DE: {
    title: "Datenschutz- und Cookie-Einstellungen",
    description:
      "Wir verwenden Cookies, um Ihr Buchungserlebnis zu verbessern, sichere Zahlungen zu ermöglichen und den Datenverkehr gemäß DSGVO zu analysieren.",
    acceptAll: "Alle Akzeptieren",
    essentialOnly: "Nur Notwendige",
    learnMore: "Datenschutzerklärung",
  },
};

const CONSENT_STORAGE_KEY = "bakuya_cookie_consent_v1";
const LEGACY_CONSENT_STORAGE_KEY = "addmetour_cookie_consent_v1";

export function CookieConsent() {
  const { language, isRtl } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY) || localStorage.getItem(LEGACY_CONSENT_STORAGE_KEY);
      if (!stored) {
        // Small delay for smooth entry animation
        const timer = setTimeout(() => setIsVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore localStorage read errors in private browsing
    }
    return undefined;
  }, []);

  const handleConsent = (level: "all" | "essential") => {
    try {
      const payload = JSON.stringify({
        level,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem(CONSENT_STORAGE_KEY, payload);
      localStorage.setItem(LEGACY_CONSENT_STORAGE_KEY, payload);
    } catch {
      // Ignore write errors
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const t: CookieDictionary = COOKIE_TEXTS[language] ?? COOKIE_TEXTS.EN ?? {
    title: "Privacy & Cookie Preferences",
    description: "We use cookies to enhance your travel booking experience.",
    acceptAll: "Accept All",
    essentialOnly: "Essential Only",
    learnMore: "Privacy Policy",
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="fixed bottom-3 start-3 end-16 sm:bottom-3 sm:start-6 sm:end-auto sm:max-w-md z-50 animate-fade-in"
    >
      <div className="flex items-center gap-2 sm:gap-3 rounded-full bg-white border border-slate-200 ps-3 pe-2 py-1.5 sm:py-2 shadow-search-bar text-ink-primary">
        <div className="hidden sm:flex h-6 w-6 rounded-full bg-wash-sky items-center justify-center shrink-0 text-cobalt">
          <Cookie className="w-3.5 h-3.5" />
        </div>

        <p className="flex-1 min-w-0 text-[11px] sm:text-xs text-ink-muted whitespace-nowrap">
          <span>
            {language === "AZ"
              ? "Kukilərdən istifadə edirik"
              : language === "RU"
              ? "Мы используем cookie"
              : language === "AR"
              ? "نستخدم ملفات تعريف الارتباط"
              : language === "FR"
              ? "Cookies utilisés"
              : language === "DE"
              ? "Wir nutzen Cookies"
              : "Cookies help improve your stay"}
          </span>
          <span className="mx-1.5 text-slate-300">·</span>
          <Link href="/terms" className="text-cobalt hover:underline font-medium">
            {language === "AZ"
              ? "Qaydalar"
              : language === "RU"
              ? "Правила"
              : language === "AR"
              ? "الخصوصية"
              : "Policy"}
          </Link>
        </p>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleConsent("all")}
            className="px-3 py-1 rounded-full text-[11px] font-semibold text-white bg-cobalt-bright hover:bg-cobalt transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.acceptAll}
          </button>
          <button
            type="button"
            onClick={() => handleConsent("essential")}
            className="text-ink-muted hover:text-ink-heading transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer"
            aria-label={t.essentialOnly}
            title={t.essentialOnly}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
