"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import { ShieldCheck, Cookie, X } from "lucide-react";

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
      className="fixed bottom-4 start-4 end-4 sm:start-auto sm:end-6 sm:max-w-md z-50 animate-fade-in"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-5 shadow-search-bar text-ink-primary">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-wash-sky flex items-center justify-center shrink-0 text-cobalt">
            <Cookie className="w-5 h-5" />
          </div>

          <div className="flex-1 pe-4">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-sm font-semibold text-ink-heading">{t.title}</h4>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">{t.description}</p>
          </div>

          <button
            type="button"
            onClick={() => handleConsent("essential")}
            className="text-ink-muted hover:text-ink-heading transition-colors p-1 cursor-pointer"
            aria-label="Dismiss cookie notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-ink-muted hover:text-cobalt underline cursor-pointer">
            {t.learnMore}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleConsent("essential")}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-ink-primary bg-wash-input hover:bg-wash-sky transition-colors cursor-pointer"
            >
              {t.essentialOnly}
            </button>
            <button
              type="button"
              onClick={() => handleConsent("all")}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-cobalt-bright hover:bg-cobalt transition-colors cursor-pointer"
            >
              {t.acceptAll}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
