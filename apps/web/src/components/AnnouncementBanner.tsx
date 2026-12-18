"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSiteSettings } from "@/lib/settings-context";
import { useLanguage } from "@/lib/i18n";
import { ArrowRight, X } from "lucide-react";

export function AnnouncementBanner() {
  const { settings } = useSiteSettings();
  const { language } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  const learnMoreText =
    language === "AR"
      ? "اعرف المزيد"
      : language === "RU"
      ? "Подробнее"
      : language === "AZ"
      ? "Ətraflı"
      : language === "FR"
      ? "En savoir plus"
      : language === "DE"
      ? "Mehr erfahren"
      : "View Details";

  const announcementBadge =
    settings.announcement.badge ||
    (language === "AR"
      ? "إعلان"
      : language === "RU"
      ? "Объявление"
      : language === "AZ"
      ? "Elan"
      : language === "FR"
      ? "Annonce"
      : language === "DE"
      ? "Ankündigung"
      : "Announcement");

  useEffect(() => {
    // Check if dismissed in this session
    if (typeof window !== "undefined") {
      const isDismissed = sessionStorage.getItem("announcement_dismissed");
      if (isDismissed === settings.announcement.text) {
        setDismissed(true);
      }
    }
  }, [settings.announcement.text]);

  if (!settings.announcement.active || !settings.announcement.text || dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("announcement_dismissed", settings.announcement.text);
    }
  };

  return (
    <div
      className="relative z-50 py-2 px-4 text-xs sm:text-sm font-medium text-brand-900 border-b border-sky-200/70 flex items-center justify-between bg-wash-sky"
    >
      <div className="flex-1 flex items-center justify-center gap-2 sm:gap-3 text-center pe-6 sm:pe-0">
        <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cobalt text-white uppercase tracking-wider">
          {announcementBadge}
        </span>

        <span className="font-medium text-ink-heading truncate max-w-xl sm:max-w-2xl">
          {settings.announcement.text}
        </span>

        {settings.announcement.link && (
          <Link
            href={settings.announcement.link}
            className="inline-flex items-center gap-1 font-semibold text-cobalt hover:underline shrink-0 ms-1 text-xs"
          >
            <span>{learnMoreText}</span>
            <ArrowRight className="h-3 w-3 rtl:rotate-180" />
          </Link>
        )}
      </div>

      <button
        onClick={handleDismiss}
        type="button"
        aria-label="Dismiss Announcement"
        className="text-ink-muted hover:text-ink-heading p-1 rounded-md hover:bg-black/5 transition-colors absolute end-2 sm:end-4 cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
