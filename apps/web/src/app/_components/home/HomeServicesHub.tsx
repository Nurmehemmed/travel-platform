"use client";

import React from "react";
import Link from "next/link";
import {
  Wifi,
  FileText,
  Car,
  Compass,
  HeartPulse,
  Briefcase,
  ArrowRight,
  ShieldCheck,
  Clock,
  Headset,
  CheckCircle2,
} from "lucide-react";
import { useLanguage, LanguageCode } from "@/lib/i18n";
import { SERVICES_HUB_TRANSLATIONS } from "@/lib/i18n/pages/services-hub";

export const HomeServicesHub: React.FC = () => {
  const { language } = useLanguage();
  const tHub = SERVICES_HUB_TRANSLATIONS[language as LanguageCode] || SERVICES_HUB_TRANSLATIONS.EN;

  const servicesConfig = [
    {
      ...tHub.services.esim,
      href: "/esim",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      icon: Wifi,
      iconBg: "bg-purple-600",
      iconColor: "text-white",
      highlight: true,
    },
    {
      ...tHub.services.visa,
      href: "/visa",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: FileText,
      iconBg: "bg-emerald-600",
      iconColor: "text-white",
      highlight: false,
    },
    {
      ...tHub.services.transfer,
      href: "/transfer",
      badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
      icon: Car,
      iconBg: "bg-sky-600",
      iconColor: "text-white",
      highlight: false,
    },
    {
      ...tHub.services.custom,
      href: "/custom-itinerary",
      badgeColor: "bg-amber-50 text-amber-800 border-amber-200",
      icon: Compass,
      iconBg: "bg-accent-500",
      iconColor: "text-brand-900",
      highlight: false,
    },
    {
      ...tHub.services.medical,
      href: "/medical",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      icon: HeartPulse,
      iconBg: "bg-rose-600",
      iconColor: "text-white",
      highlight: false,
    },
    {
      ...tHub.services.mice,
      href: "/mice",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: Briefcase,
      iconBg: "bg-brand-800",
      iconColor: "text-white",
      highlight: false,
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 bg-surface-sky border-b border-sky-100">
      <div className="container-section">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="section-label mb-2">{tHub.badge}</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              {tHub.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
            {tHub.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesConfig.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                className={`group relative rounded-2xl p-6 transition-all duration-200 flex flex-col justify-between border bg-white shadow-card hover:shadow-card-hover ${
                  srv.highlight
                    ? "border-brand-300 ring-1 ring-brand-200"
                    : "border-slate-200/80 hover:border-sky-300"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${srv.iconBg} ${srv.iconColor}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </div>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider border ${srv.badgeColor}`}
                    >
                      {srv.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {srv.desc}
                  </p>

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    {srv.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[11px] font-medium text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={srv.href}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                      srv.highlight
                        ? "bg-brand-800 hover:bg-brand-700 text-white"
                        : "bg-slate-100 hover:bg-brand-800 text-slate-800 hover:text-white"
                    }`}
                  >
                    <span>{srv.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 pt-6 border-t border-sky-200/60 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{tHub.trust1}</span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Clock className="h-4 w-4 text-accent-600 shrink-0" />
            <span>{tHub.trust2}</span>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <Headset className="h-4 w-4 text-sky-600 shrink-0" />
            <span>{tHub.trust3}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
