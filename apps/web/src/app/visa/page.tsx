"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShieldCheck, Clock, CheckCircle2, AlertCircle, ArrowRight,
  Search, FileText, HelpCircle, MapPin, ChevronRight, ChevronDown, Globe, AlertTriangle, Car
} from "lucide-react";
import { COUNTRIES, getCountryEligibility } from "@/lib/visa-countries";
import { SubpageNavbar } from "@/components/SubpageNavbar";
import { HomeFooter } from "@/app/_components/home/HomeFooter";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { CustomSelect } from "@/components/CustomSelect";
import { CURRENT_BRAND } from "@/lib/brand";

export default function VisaLandingPage() {
  const { t } = useLanguage();
  const { formatPrice, currency, activeCurrency } = useCurrency();
  const [selectedCountry, setSelectedCountry] = useState("");
  const [eligibilityResult, setEligibilityResult] = useState<ReturnType<typeof getCountryEligibility> | null>(null);
  const [hasChecked, setHasChecked] = useState(false);

  const handleCheckEligibility = (countryName: string) => {
    setSelectedCountry(countryName);
    if (!countryName) {
      setEligibilityResult(null);
      setHasChecked(false);
      return;
    }
    const result = getCountryEligibility(countryName);
    setEligibilityResult(result);
    setHasChecked(true);
  };

  return (
    <div className="min-h-screen bg-white text-ink-primary">
      {/* ═══════════════════════════════════════════════════════ HEADER */}
      <SubpageNavbar
        badge={t.visaPage.headerBadge}
        rightSlot={
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/visa/track"
              className="text-xs font-medium text-ink-primary hover:text-cobalt transition-colors flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl hover:bg-wash-input shrink-0"
              title={t.nav.trackVisa}
              aria-label={t.nav.trackVisa}
            >
              <FileText className="h-3.5 w-3.5 text-cobalt shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">{t.nav.trackVisa}</span>
            </Link>
            <Link
              href="/visa/apply"
              aria-label="Apply for Azerbaijan ASAN e-Visa"
              className="hidden sm:inline-flex rounded-xl px-4 py-1.5 text-xs font-semibold bg-sun hover:bg-sun-hover text-brand-950 transition-colors shrink-0 whitespace-nowrap"
            >
              {t.nav.applyVisa}
            </Link>
          </div>
        }
      />

      {/* ═══════════════════════════════════════════════════════ HERO */}
      <section className="relative z-10 py-14 sm:py-20 pb-24 bg-gradient-to-b from-wash-heroTop via-wash-heroMid to-wash-heroBot">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 text-center">
          <span className="inline-block rounded-full bg-white/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cobalt mb-4">
            {t.visaPage.heroBadge}
          </span>
          <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-semibold text-ink-heading leading-tight break-words">
            {t.visaPage.heroTitle}{" "}
            <span className="text-cobalt">{t.visaPage.heroSubtitle}</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-ink-primary/80 max-w-2xl mx-auto leading-relaxed">
            {t.visaPage.heroDesc}
          </p>

          {/* Quick Eligibility Checker */}
          <div className="mt-10 rounded-2xl bg-white p-5 sm:p-6 shadow-search-bar text-left max-w-2xl mx-auto border border-sky-100/80">
            <label className="block text-[11px] font-semibold text-ink-muted uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-cobalt" />
              {t.visaPage.checkEligibility}
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <CustomSelect
                  value={selectedCountry}
                  onChange={(val) => handleCheckEligibility(val)}
                  searchable={true}
                  placeholder={t.visaPage.selectCountry}
                  options={COUNTRIES.map((c) => ({
                    value: c.name,
                    label: `${c.name} ${c.category === "visa_free" ? "(Visa-Free)" : ""}`.trim(),
                  }))}
                />
              </div>
              <Link
                href={
                  eligibilityResult?.category === "visa_free"
                    ? "#"
                    : selectedCountry
                    ? `/visa/apply?country=${encodeURIComponent(selectedCountry)}`
                    : "/visa/apply"
                }
                className={`rounded-xl px-6 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition-colors shrink-0 ${
                  eligibilityResult?.category === "visa_free"
                    ? "opacity-50 cursor-not-allowed bg-slate-300 text-slate-600"
                    : "bg-sun hover:bg-sun-hover text-brand-950 cursor-pointer"
                }`}
              >
                {t.visaPage.applyNow} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Live Result Feedback */}
            {hasChecked && eligibilityResult && (
              <div className="mt-4 pt-4 border-t border-slate-100 animate-fade-in">
                {eligibilityResult.category === "visa_free" && (
                  <div className="rounded-xl p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm">No visa needed for your passport</p>
                      <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                        Citizens of <b>{eligibilityResult.name}</b> are exempt from visa requirements ({eligibilityResult.stayDuration}).
                        You can enter Azerbaijan directly with your valid national passport or ID card!
                      </p>
                    </div>
                  </div>
                )}

                {eligibilityResult.category === "evisa_eligible" && (
                  <div className="rounded-xl p-4 bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3">
                    <FileText className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm">Eligible for the official e-Visa</p>
                      <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                        Citizens of <b>{eligibilityResult.name}</b> can obtain a single-entry electronic visa online.
                        Choose between <b>Standard (3 Days)</b> or <b>Urgent (3 Hours)</b> processing below.
                      </p>
                    </div>
                  </div>
                )}

                {eligibilityResult.category === "embassy_required" && (
                  <div className="rounded-xl p-4 bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm">Consular Visa Required</p>
                      <p className="text-xs text-blue-800 mt-1 leading-relaxed">
                        Citizens of <b>{eligibilityResult.name}</b> currently require an in-person sticker visa issued by an Embassy or Consulate of the Republic of Azerbaijan.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ PRICING & TIERS */}
      <section className="py-20 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-cobalt mb-2">{t.visaPage.pricingTitle}</p>
            <h2 className="font-sans text-3xl sm:text-4xl font-semibold text-ink-heading">
              {t.visaPage.pricingSubtitle}
            </h2>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              Every package includes official government fees, human pre-check of passport photo/scan,
              error prevention, and automatic delivery to your inbox.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Standard Tier */}
            <div className="rounded-3xl bg-wash-input/70 p-7 sm:p-8 border border-slate-100 shadow-soft-card flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-full bg-white text-ink-heading font-semibold px-3.5 py-1 text-xs uppercase tracking-wider">
                    {t.visaPage.standardTitle}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-ink-muted">
                    <Clock className="h-3.5 w-3.5 text-cobalt" /> {t.visaPage.standardDays}
                  </div>
                </div>
                <h3 className="font-sans text-2xl font-semibold text-ink-heading mb-2">{t.visaPage.standardTitle}</h3>
                <p className="text-xs text-ink-muted mb-6">
                  For travelers applying ahead of their trip. Valid for 90 days with a 30-day stay.
                </p>

                <div className="mb-6 p-4 rounded-2xl bg-white">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-ink-heading">{formatPrice(59)}</span>
                    <span className="text-xs text-ink-muted font-medium">{activeCurrency.code} / applicant</span>
                  </div>
                  <div className="mt-2 text-[11px] text-ink-muted flex justify-between border-t border-slate-100 pt-2">
                    <span>Govt Fee: {formatPrice(26)}</span>
                    <span>Concierge: {formatPrice(33)}</span>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-ink-primary mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Official Single-Entry e-Visa
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Full Document & Photo Pre-Check
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> Zero Risk of Format Typos
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" /> PDF Delivery via Email & WhatsApp
                  </li>
                </ul>
              </div>

              <Link
                href="/visa/apply?type=standard"
                className="w-full rounded-xl py-3.5 text-center text-xs font-semibold text-ink-heading bg-white border border-slate-200 hover:border-cobalt hover:text-cobalt transition-colors cursor-pointer"
              >
                {t.visaPage.applyStandard}
              </Link>
            </div>

            {/* Urgent Tier — Soft Lavender Highlight Card */}
            <div className="rounded-3xl p-7 sm:p-8 bg-wash-lavender border-2 border-cobalt/30 shadow-search-bar relative overflow-hidden flex flex-col justify-between text-ink-heading">
              <div className="absolute top-0 end-0 bg-sun text-brand-950 text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl">
                Best for short-notice trips
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-full bg-white text-cobalt font-semibold px-3.5 py-1 text-xs uppercase tracking-wider">
                    {t.visaPage.expressTitle}
                  </span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-cobalt">
                    <Clock className="h-3.5 w-3.5" /> {t.visaPage.expressHours}
                  </div>
                </div>
                <h3 className="font-sans text-2xl font-semibold text-ink-heading mb-2">{t.visaPage.expressTitle}</h3>
                <p className="text-xs text-ink-muted mb-6">
                  For last-minute departures and tight travel schedules. Processed with highest government priority.
                </p>

                <div className="mb-6 p-4 rounded-2xl bg-white">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-cobalt">{formatPrice(110)}</span>
                    <span className="text-xs text-ink-muted font-medium">{activeCurrency.code} / applicant</span>
                  </div>
                  <div className="mt-2 text-[11px] text-ink-muted flex justify-between border-t border-slate-100 pt-2">
                    <span>Govt Fee: {formatPrice(61)}</span>
                    <span>Rush Concierge: {formatPrice(49)}</span>
                  </div>
                </div>

                <ul className="space-y-3 text-xs text-ink-primary mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cobalt shrink-0" /> Priority 3-Hour Government Dispatch
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cobalt shrink-0" /> Dedicated 24/7 Visa Officer
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cobalt shrink-0" /> Instant Telegram / WhatsApp Confirmation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-cobalt shrink-0" /> Direct Airport Check-In Ready PDF
                  </li>
                </ul>
              </div>

              <Link
                href="/visa/apply?type=urgent"
                className="w-full rounded-xl py-3.5 text-center text-xs font-semibold text-white bg-cobalt-bright hover:bg-cobalt transition-colors cursor-pointer"
              >
                {t.visaPage.applyExpress} &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ HOW IT WORKS */}
      <section className="py-20 bg-wash-sky">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-sans text-3xl font-semibold text-ink-heading">4 Simple Steps to Your Visa</h2>
            <p className="mt-2 text-sm text-ink-muted">No embassy visits, no postal mail, 100% online.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "01", title: "Fill Details Online", desc: "Enter your passport and trip details in our 2-minute secure form." },
              { num: "02", title: "Upload Passport", desc: "Snap a photo of your passport page. Our specialists verify it instantly." },
              { num: "03", title: "Quality Pre-Screen", desc: "We check every detail against evisa.gov.az rules to guarantee zero rejection." },
              { num: "04", title: "Receive e-Visa PDF", desc: "Download your official electronic visa sent directly to your email." },
            ].map((step) => (
              <div key={step.num} className="p-6 rounded-2xl bg-white shadow-soft-card relative">
                <span className="font-sans text-3xl font-bold text-cobalt/30 block mb-2">{step.num}</span>
                <h4 className="font-semibold text-ink-heading text-sm mb-1.5">{step.title}</h4>
                <p className="text-xs text-ink-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ ESSENTIAL VISA & BORDER FAQS */}
      <section className="py-20 bg-white">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block rounded-full bg-wash-sky text-cobalt font-semibold px-4 py-1 text-xs uppercase tracking-wider mb-3">
              Essential Immigration Guidance
            </span>
            <h2 className="font-sans text-2xl md:text-3xl font-semibold text-ink-heading">
              Crucial Azerbaijan Border & Visa Regulations
            </h2>
            <p className="mt-2 text-xs md:text-sm text-ink-muted">
              Key immigration rules every international traveler must know before flying to Baku.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "⚠️ Mandatory 15-Day Migration Registration (DMX Rule)",
                a: "Under Republic of Azerbaijan immigration law, any foreigner staying longer than 15 calendar days MUST register at their place of residence with the State Migration Service (DMX). While 4-star and 5-star hotels handle this automatically at check-in, travelers staying in Airbnbs, rental apartments, or private homes must file registration within 15 days of arrival. Failure to do so results in a 300–400 AZN (~$175–$235 USD) fine at airport passport control upon departure. If you are staying in an Airbnb, contact our concierge team and we will guide or submit your registration for you.",
              },
              {
                q: "✈️ Land Borders Closed (Arrivals by Air Only)",
                a: "Azerbaijan's land borders with Georgia, Russia, Iran, and Turkey remain closed for international passenger transit. All foreign tourists must enter Azerbaijan by international flights arriving at Heydar Aliyev International Airport (GYD Baku), Ganja (GJA), or Nakhchivan (NAJ). Crossing by land (e.g. train or taxi from Tbilisi) is not currently permitted.",
              },
              {
                q: "🛂 Armenian Stamps in Passport: Can I Still Enter?",
                a: "Yes! Having visited Armenia or having Armenian stamps/visas in your passport does NOT legally prevent you from entering Azerbaijan. However, foreign nationals who entered the Nagorno-Karabakh region without official permission from the Azerbaijani government during the previous conflict are considered to have violated state border laws and are denied entry.",
              },
              {
                q: "🔄 Is the ASAN e-Visa Single-Entry or Multi-Entry?",
                a: "The official ASAN electronic visa is strictly a SINGLE-ENTRY visa. It is valid for travel within a 90-day window and permits a stay of up to 30 days. If you exit Azerbaijan (e.g. taking a side trip to Georgia or Dubai) and wish to return, you must obtain a new e-Visa before your re-entry.",
              },
              {
                q: "⏳ Passport Validity Requirement",
                a: "Your passport must have at least 3 months (90 days) of remaining validity beyond the expiration date of your e-Visa (which is approximately 6 months from your initial arrival date in Azerbaijan). Passports expiring sooner will be rejected by immigration authorities.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl bg-wash-input/60 p-6 transition-colors hover:bg-wash-sky/60"
              >
                <h3 className="font-semibold text-sm md:text-base text-ink-heading mb-2 flex items-start gap-2">
                  {item.q}
                </h3>
                <p className="text-xs md:text-sm text-ink-muted leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
