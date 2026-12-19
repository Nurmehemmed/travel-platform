"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { useLanguage, LanguageCode } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";
import { SERVICE_FLAGS } from "@/lib/service-flags";

const LABELS: Record<
  LanguageCode,
  { title: string; subtitle: string; badge: string }
> = {
  EN: {
    title: "Custom Itinerary",
    subtitle: "Bespoke Private Tour",
    badge: "3-Step Builder",
  },
  AZ: {
    title: "Özəl Marşrut",
    subtitle: "Fərdi VIP Tur",
    badge: "3-Addımlı",
  },
  RU: {
    title: "Свой Маршрут",
    subtitle: "Индивидуальный тур",
    badge: "3 шага",
  },
  AR: {
    title: "برنامج سياحي مخصص",
    subtitle: "جولة VIP خاصة",
    badge: "3 خطوات",
  },
  FR: {
    title: "Itinéraire Sur Mesure",
    subtitle: "Circuit Privé VIP",
    badge: "3 étapes",
  },
  DE: {
    title: "Individuelle Reise",
    subtitle: "Maßgeschneiderte Tour",
    badge: "3 Schritte",
  },
};

export default function FloatingCustomItinerary() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const { settings } = useSiteSettings();

  // Hide if disabled by feature flag or operational settings
  if (!SERVICE_FLAGS.customItinerary || settings?.operations?.floatingItinerary === false) {
    return null;
  }

  // Hide on homepage (to keep first-impression viewport airy), custom-itinerary builder itself,
  // admin dashboard, checkout, or voucher
  const isExcluded =
    pathname === "/" ||
    pathname.startsWith("/custom-itinerary") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/voucher") ||
    pathname.startsWith("/tours/") ||
    pathname.startsWith("/transfer/book") ||
    pathname.startsWith("/transfer/track") ||
    pathname.startsWith("/visa/apply") ||
    pathname.startsWith("/visa/pay") ||
    pathname.startsWith("/visa/track");

  if (isExcluded) return null;

  const t = LABELS[language] || LABELS.EN;


  return (
    <aside
      aria-label="Interactive Custom Itinerary Planner"
      className="fixed bottom-4 sm:bottom-6 start-3 sm:start-6 z-40 print:hidden transition-all duration-300 pointer-events-auto animate-fade-in"
    >
      <Link
        href="/custom-itinerary"
        aria-label="Build your custom private Azerbaijan and Caucasus itinerary"
        className="group relative flex items-center rounded-full p-1.5 sm:ps-2.5 sm:pe-4 sm:py-2 shadow-search-bar transition-colors duration-200 border border-sky-100 hover:border-cobalt/40 bg-white/95 backdrop-blur-md text-ink-heading"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun text-brand-950">
          <Compass className="h-4 w-4" />
        </div>

        {/* Text Details - Visible on sm screens and up */}
        <div className="hidden sm:flex flex-col text-start leading-none sm:ms-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-ink-muted">
            {t.subtitle}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-ink-heading sm:mt-0.5 flex items-center gap-1 group-hover:text-cobalt transition-colors">
            {t.title}
            <ArrowRight className="h-3 w-3 text-cobalt rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </span>
        </div>

        {/* Builder Badge (hidden on smallest screens) */}
        <span className="hidden sm:inline-block ms-2 rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider bg-wash-sky text-cobalt">
          {t.badge}
        </span>
      </Link>
    </aside>
  );
}
