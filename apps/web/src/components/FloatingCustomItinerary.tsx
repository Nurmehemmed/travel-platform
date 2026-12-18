"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass } from "lucide-react";
import { useLanguage, LanguageCode } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";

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

  // Hide if disabled in operational settings
  if (settings?.operations?.floatingItinerary === false) {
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
        className="group relative flex items-center rounded-full p-1.5 sm:ps-2.5 sm:pe-4 sm:py-2 shadow-lg transition-colors duration-200 border border-accent-400/40 hover:border-accent-300 bg-brand-800 hover:bg-brand-700 text-white"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500 text-brand-900">
          <Compass className="h-4 w-4" />
        </div>

        {/* Text Details - Visible on sm screens and up */}
        <div className="hidden sm:flex flex-col text-start leading-none sm:ms-2">
          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300/90">
            {t.subtitle}
          </span>
          <span className="text-xs sm:text-sm font-black text-white sm:mt-0.5 flex items-center gap-1">
            {t.title}
            <ArrowRight className="h-3 w-3 text-accent-400 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </span>
        </div>

        {/* Builder Badge (hidden on smallest screens) */}
        <span className="hidden sm:inline-block ms-1 rounded-full px-2 py-0.5 text-[9px] font-black uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
          {t.badge}
        </span>
      </Link>
    </aside>
  );
}
