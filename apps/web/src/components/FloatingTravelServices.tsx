"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Car, Wifi, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";
import { CURRENT_BRAND } from "@/lib/brand";
import { SERVICE_FLAGS } from "@/lib/service-flags";

export default function FloatingTravelServices() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { settings } = useSiteSettings();

  // Hide completely on admin portal, booking wizards, payment, and tracking funnels
  const isExcluded =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/tours/") ||
    pathname.startsWith("/transfer/book") ||
    pathname.startsWith("/transfer/track") ||
    pathname.startsWith("/visa/apply") ||
    pathname.startsWith("/visa/pay") ||
    pathname.startsWith("/visa/track");

  if (isExcluded) return null;

  const isHomePage = pathname === "/";
  const isVisaPage = pathname.startsWith("/visa");
  const isTransferPage = pathname.startsWith("/transfer");
  const isEsimPage = pathname.startsWith("/esim");

  // Keep the homepage open and uncluttered: hide the floating service capsule on `/`
  // and keep only WhatsApp FAB.
  const showServices = !isHomePage && settings?.operations?.floatingServices !== false;
  const showVisa = SERVICE_FLAGS.visa;
  const showTransfer = SERVICE_FLAGS.transfer;
  const showEsim = SERVICE_FLAGS.esim;
  const showWhatsapp = settings?.operations?.floatingWhatsapp !== false && Boolean(settings?.contact?.whatsappUrl);

  // If all floating widgets on the right dock are disabled, hide the entire aside
  if (!showServices && !showWhatsapp) {
    return null;
  }

  return (
    <aside
      aria-label="Quick travel services and WhatsApp support dock"
      className="fixed bottom-4 sm:bottom-6 end-3 sm:end-6 z-40 print:hidden transition-all duration-300 flex items-center gap-2 sm:gap-2.5 max-w-[calc(100vw-1.5rem)] pointer-events-auto"
    >
      {/* Quick Services Dock: Transfer on /esim or /visa */}
      {showServices && showTransfer && ((isVisaPage && !isTransferPage) || (isEsimPage && !showVisa)) && (
        <Link
          href="/transfer"
          aria-label="Book Baku Airport Transfer (GYD)"
          className="group flex items-center gap-2 sm:gap-2.5 rounded-full ps-2 sm:ps-2.5 pe-2.5 sm:pe-3.5 py-1.5 sm:py-2 shadow-search-bar bg-white/95 backdrop-blur-md transition-colors duration-200 border border-sky-100 hover:border-cobalt/40 shrink-0"
        >
          <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-wash-sky text-cobalt shadow-2xs">
            <Car className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col text-start leading-tight">
            <span className="hidden sm:block text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">
              {t.nav.transfer} · GYD
            </span>
            <span className="text-[12px] sm:text-[13.5px] font-semibold text-ink-heading flex items-center gap-1 tracking-tight group-hover:text-cobalt transition-colors">
              {t.floating.transfer} <ArrowRight className="h-3 w-3 text-cobalt rtl:rotate-180" />
            </span>
          </div>
          <span className="hidden sm:inline-block ms-1 rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-wash-sky text-cobalt shrink-0">
            {t.floating.transferSupport}
          </span>
        </Link>
      )}

      {/* Quick Services Dock on /transfer -> e-Visa (if enabled) or eSIM */}
      {showServices && isTransferPage && !isVisaPage && showVisa && (
        <Link
          href="/visa"
          aria-label="Official Azerbaijan ASAN e-Visa Online Application"
          className="group flex items-center gap-2 sm:gap-2.5 rounded-full ps-2 sm:ps-2.5 pe-2.5 sm:pe-3.5 py-1.5 sm:py-2 shadow-search-bar bg-white/95 backdrop-blur-md transition-colors duration-200 border border-sky-100 hover:border-cobalt/40 shrink-0"
        >
          <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-sun-warm shadow-2xs">
            <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col text-start leading-tight">
            <span className="hidden sm:block text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">
              ASAN · 3H
            </span>
            <span className="text-[12px] sm:text-[13.5px] font-semibold text-ink-heading flex items-center gap-1 tracking-tight group-hover:text-cobalt transition-colors">
              {t.floating.evisa} <ArrowRight className="h-3 w-3 text-cobalt rtl:rotate-180" />
            </span>
          </div>
          <span className="hidden sm:inline-block ms-1 rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-sun text-brand-950 shrink-0">
            {t.floating.evisaSpeed}
          </span>
        </Link>
      )}

      {showServices && isTransferPage && !showVisa && showEsim && (
        <Link
          href="/esim"
          aria-label="Buy Azerbaijan 4G/5G Tourist eSIM"
          className="group flex items-center gap-2 sm:gap-2.5 rounded-full ps-2 sm:ps-2.5 pe-2.5 sm:pe-3.5 py-1.5 sm:py-2 shadow-search-bar bg-white/95 backdrop-blur-md transition-colors duration-200 border border-sky-100 hover:border-cobalt/40 shrink-0"
        >
          <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600 shadow-2xs">
            <Wifi className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
          </div>
          <div className="flex flex-col text-start leading-tight">
            <span className="hidden sm:block text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">
              4G/5G · QR
            </span>
            <span className="text-[12px] sm:text-[13.5px] font-semibold text-ink-heading flex items-center gap-1 tracking-tight group-hover:text-cobalt transition-colors">
              Tourist eSIM <ArrowRight className="h-3 w-3 text-cobalt rtl:rotate-180" />
            </span>
          </div>
          <span className="hidden sm:inline-block ms-1 rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 shrink-0">
            4G/5G
          </span>
        </Link>
      )}

      {showServices && !isVisaPage && !isTransferPage && !isEsimPage && (showVisa || showTransfer || showEsim) && (
        /* Unified Airy White Capsule for other subpages */
        <div
          className="relative flex items-center rounded-full p-1 sm:p-1.5 shadow-search-bar bg-white/95 backdrop-blur-md border border-sky-100 transition-all duration-300 shrink-0"
        >
          {showVisa && (
            <>
              <Link
                href="/visa"
                aria-label="Official Azerbaijan ASAN e-Visa Application (3h Fast Track)"
                className="group flex items-center gap-1.5 sm:gap-2 rounded-full px-2 sm:px-3 py-1 sm:py-1.5 transition-all duration-200 hover:bg-wash-input active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-sun-warm">
                  <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
                </div>
                <div className="flex flex-col text-start leading-tight">
                  <span className="hidden sm:block text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">
                    ASAN · 3H
                  </span>
                  <span className="text-[12px] sm:text-[13.5px] font-semibold text-ink-heading whitespace-nowrap tracking-tight group-hover:text-cobalt transition-colors">
                    {t.floating.evisa}
                  </span>
                </div>
                <span className="hidden sm:inline-block rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-sun text-brand-950 shrink-0">
                  {t.floating.evisaSpeed}
                </span>
              </Link>
              {showTransfer && <div className="h-5 sm:h-6 w-px bg-slate-200 mx-0.5 sm:mx-1 shrink-0" />}
            </>
          )}

          {showTransfer && (
            <Link
              href="/transfer"
              aria-label="Book Baku Airport (GYD) Private Transfer"
              className="group flex items-center gap-1.5 sm:gap-2 rounded-full px-2 sm:px-3 py-1 sm:py-1.5 transition-all duration-200 hover:bg-wash-input active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-wash-sky text-cobalt">
                <Car className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col text-start leading-tight">
                <span className="hidden sm:block text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">
                  AIRPORT · GYD
                </span>
                <span className="text-[12px] sm:text-[13.5px] font-semibold text-ink-heading whitespace-nowrap tracking-tight group-hover:text-cobalt transition-colors">
                  {t.floating.transfer}
                </span>
              </div>
              <span className="hidden sm:inline-block rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-wash-sky text-cobalt shrink-0">
                {t.floating.transferSupport}
              </span>
            </Link>
          )}

          {!showVisa && showEsim && (
            <>
              {showTransfer && <div className="h-5 sm:h-6 w-px bg-slate-200 mx-0.5 sm:mx-1 shrink-0" />}
              <Link
                href="/esim"
                aria-label="Buy Azerbaijan 4G/5G Tourist eSIM"
                className="group flex items-center gap-1.5 sm:gap-2 rounded-full px-2 sm:px-3 py-1 sm:py-1.5 transition-all duration-200 hover:bg-wash-input active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                  <Wifi className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2.2} />
                </div>
                <div className="flex flex-col text-start leading-tight">
                  <span className="hidden sm:block text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">
                    4G/5G · QR
                  </span>
                  <span className="text-[12px] sm:text-[13.5px] font-semibold text-ink-heading whitespace-nowrap tracking-tight group-hover:text-cobalt transition-colors">
                    eSIM
                  </span>
                </div>
                <span className="hidden sm:inline-block rounded-full px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 shrink-0">
                  4G/5G
                </span>
              </Link>
            </>
          )}
        </div>
      )}

      {/* WHATSAPP INSTANT CHAT BUTTON */}
      {showWhatsapp && (
        <a
          href={settings.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${CURRENT_BRAND.name} travel specialist on WhatsApp (${settings.contact.whatsappPhone})`}
          title={`Chat with us on WhatsApp (${settings.contact.whatsappPhone})`}
          className="relative group flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full text-white shadow-lg bg-[#25D366] hover:bg-[#1ebe5b] transition-colors duration-200 border border-white/20"
        >
          {/* Online Pulse Indicator */}
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-emerald-400 border-2 border-white" />
          </span>

          <svg
            className="h-5 w-5 sm:h-5.5 sm:w-5.5 fill-current "
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
      )}
    </aside>
  );
}
