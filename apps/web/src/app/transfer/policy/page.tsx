"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Car,
  ShieldCheck,
  Clock,
  Calendar,
  Plane,
  DollarSign,
  Briefcase,
  Headphones,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  FileText,
} from "lucide-react";
import { SubpageNavbar } from "@/components/SubpageNavbar";
import { HomeFooter } from "@/app/_components/home/HomeFooter";
import { useLanguage } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";
import { LOCALIZED_TRANSFER_POLICY } from "@/lib/pages-i18n";

export default function TransferPolicyPage() {
  const { language, t } = useLanguage();
  const { settings } = useSiteSettings();
  const pol = LOCALIZED_TRANSFER_POLICY[language] || LOCALIZED_TRANSFER_POLICY.EN!;
  const cancelHours = settings.transferPolicy.cancellationHours || 24;
  const waitMins = settings.transferPolicy.waitTimeIntlMins || 60;
  const dispatchPhone = settings.transferPolicy.dispatchPhone || "+994 12 404 78 88";
  const dispatchWhatsappClean = (settings.transferPolicy.dispatchWhatsapp || "+994 12 404 78 88").replace(/\D/g, "");

  const sectionIcons = [
    <Calendar key="advance" className="h-5 w-5 text-sky-600" />,
    <Clock key="clock" className="h-5 w-5 text-emerald-600" />,
    <Plane key="plane" className="h-5 w-5 text-sky-600" />,
    <ShieldCheck key="vip" className="h-5 w-5 text-amber-600" />,
    <DollarSign key="price" className="h-5 w-5 text-emerald-600" />,
    <Briefcase key="bag" className="h-5 w-5 text-indigo-600" />,
    <Car key="car" className="h-5 w-5 text-blue-600" />,
    <Headphones key="support" className="h-5 w-5 text-rose-600" />,
  ];

  const sectionsList = [
    pol.sections.advanceBooking,
    pol.sections.cancellation,
    pol.sections.flightTracking,
    pol.sections.meetAndGreet,
    pol.sections.pricingGuarantee,
    pol.sections.luggageSafety,
    pol.sections.vehicleStandards,
    pol.sections.emergencyDispatch,
  ];

  return (
    <div className="min-h-screen bg-white text-ink-primary">
      {/* ═══════════════════════════════════════════════════════ HEADER */}
      <SubpageNavbar
        backHref="/transfer"
        backLabel="Transfers"
        badge={t.transferPage.headerBadge}
        rightSlot={
          <Link
            href="/transfer/book"
            className="rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors flex items-center gap-1.5 text-white bg-cobalt-bright hover:bg-cobalt"
          >
            <span>{t.nav.bookTransfer}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      {/* ═══════════════════════════════════════════════════════ HERO BANNER */}
      <section className="py-12 sm:py-16 pb-18 bg-gradient-to-b from-wash-heroTop via-wash-heroMid to-wash-heroBot">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-ink-muted mb-3">
            <Link href="/" className="hover:text-cobalt">Home</Link>
            <span>/</span>
            <Link href="/transfer" className="hover:text-cobalt">Transfers</Link>
            <span>/</span>
            <span className="text-cobalt font-semibold">Policy</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1 text-xs font-semibold text-cobalt mb-3">
            <ShieldCheck className="h-3.5 w-3.5 text-cobalt" />
            <span>Service Level Agreement</span>
          </div>

          <h1 className="font-sans text-2xl sm:text-4xl font-semibold tracking-tight text-ink-heading">
            {pol.pageTitle}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-ink-primary/80 max-w-2xl">
            {pol.pageSubtitle}
          </p>
          <div className="mt-4 text-xs text-ink-muted">
            {pol.lastUpdated}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ HIGHLIGHT CARDS */}
      <div className="container-section max-w-4xl mx-auto -mt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-white p-4 shadow-md border border-emerald-100 text-center">
            <div className="text-2xl mb-1">🛡️</div>
            <div className="text-xs font-bold text-slate-800">{cancelHours}h Free Cancel</div>
            <div className="text-[10px] text-slate-500 mt-0.5">100% full refund</div>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-md border border-sky-100 text-center">
            <div className="text-2xl mb-1">📡</div>
            <div className="text-xs font-bold text-slate-800">Flight Radar</div>
            <div className="text-[10px] text-slate-500 mt-0.5">Live delay adjustment</div>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-md border border-amber-100 text-center">
            <div className="text-2xl mb-1">⏳</div>
            <div className="text-xs font-bold text-slate-800">{waitMins} Min Free Wait</div>
            <div className="text-[10px] text-slate-500 mt-0.5">After landing</div>
          </div>
          <div className="rounded-xl bg-white p-4 shadow-md border border-purple-100 text-center">
            <div className="text-2xl mb-1">💎</div>
            <div className="text-xs font-bold text-slate-800">All-Inclusive</div>
            <div className="text-[10px] text-slate-500 mt-0.5">No hidden fees</div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════ DETAILED POLICY SECTIONS */}
      <div className="container-section max-w-4xl mx-auto pt-8 space-y-5">
        {sectionsList.map((sec, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white p-6 sm:p-7 shadow-sm border border-sky-100 space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 border border-sky-200/60 shadow-2xs">
                  {sectionIcons[idx]}
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {sec.title}
                </h2>
              </div>
              {sec.badge && (
                <span className="self-start sm:self-auto rounded-md bg-sky-100/90 px-2.5 py-1 text-xs font-bold text-sky-800">
                  {sec.badge}
                </span>
              )}
            </div>

            <ul className="space-y-2 pt-1 pl-6 text-xs sm:text-sm text-slate-600 leading-relaxed list-disc marker:text-sky-500">
              {sec.points.map((pt, pIdx) => (
                <li key={pIdx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* 24/7 Dispatch Contact Card */}
        <div className="rounded-3xl bg-wash-lavender text-ink-heading p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-start">
            <h3 className="text-lg font-semibold text-ink-heading">24/7 Bilingual Operations Dispatch</h3>
            <p className="text-xs text-ink-muted max-w-lg">
              Have a last-minute flight change, customs delay, or special baggage requirement? Contact our live operations team directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${dispatchWhatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-sun hover:bg-sun-hover text-brand-950 px-4 py-2.5 text-xs font-semibold transition-colors flex items-center gap-2"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Dispatch</span>
            </a>
            <a
              href={`tel:${dispatchPhone.replace(/\s+/g, "")}`}
              className="rounded-xl bg-white text-ink-heading hover:text-cobalt px-4 py-2.5 text-xs font-semibold transition-colors flex items-center gap-2 shadow-2xs"
            >
              <PhoneCall className="h-4 w-4 text-cobalt" />
              <span>{dispatchPhone}</span>
            </a>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 pb-12">
          <Link
            href="/transfer"
            className="text-xs font-semibold text-cobalt hover:underline flex items-center gap-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Airport Transfers</span>
          </Link>
          <Link
            href="/terms"
            className="text-xs font-semibold text-ink-muted hover:text-cobalt flex items-center gap-1.5"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>General Platform Terms of Service</span>
          </Link>
        </div>
      </div>

      <HomeFooter />
    </div>
  );
}
