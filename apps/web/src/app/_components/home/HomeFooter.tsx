"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Globe, Mail, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";
import { BrandLogo } from "@/components/BrandLogo";
import { CURRENT_BRAND } from "@/lib/brand";
import { SERVICE_FLAGS } from "@/lib/service-flags";

export const HomeFooter: React.FC = () => {
  const { language, t } = useLanguage();
  const { settings: siteConfig } = useSiteSettings();

  return (
    <footer className="bg-footer-navy text-white pt-16 pb-12">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Clean Brand Logo */}
        <div className="flex justify-center pb-12 border-b border-white/10">
          <BrandLogo variant="footer" showTagline={false} />
        </div>

        {/* 4 Serene Balanced Columns (3–4 Links Each) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-footer-accent mb-4">
              {language === "AZ" ? "Keçidlər" : language === "RU" ? "Навигация" : "Explore"}
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="#tours" className="hover:text-white transition-colors">
                  {t.nav.tours}
                </Link>
              </li>
              <li>
                <Link href="#destinations" className="hover:text-white transition-colors">
                  {t.nav.destinations}
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-white transition-colors">
                  {t.nav.faq}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-footer-accent mb-4">
              {language === "AZ" ? "Bronlaşdırma" : language === "RU" ? "Бронирование" : "Booking"}
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SERVICE_FLAGS.visa && (
                <li>
                  <Link href="/visa" className="hover:text-white transition-colors">
                    {t.nav.evisa}
                  </Link>
                </li>
              )}
              {SERVICE_FLAGS.transfer && (
                <>
                  <li>
                    <Link href="/transfer" className="hover:text-white transition-colors">
                      {t.nav.transfer}
                    </Link>
                  </li>
                  <li>
                    <Link href="/transfer/book" className="hover:text-white transition-colors">
                      {t.nav.bookTransfer}
                    </Link>
                  </li>
                  <li>
                    <Link href="/transfer/track" className="hover:text-white transition-colors">
                      {t.nav.trackTransfer}
                    </Link>
                  </li>
                </>
              )}
              {SERVICE_FLAGS.esim && (
                <li>
                  <Link href="/esim" className="hover:text-white transition-colors">
                    eSIM 4G/5G
                  </Link>
                </li>
              )}
              {SERVICE_FLAGS.customItinerary && (
                <li>
                  <Link href="/custom-itinerary" className="hover:text-white transition-colors">
                    {language === "AZ" ? "Fərdi Marşrut" : language === "RU" ? "Свой маршрут" : "Custom Itinerary"}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-footer-accent mb-4">
              {language === "AZ" ? "Məlumat" : language === "RU" ? "Информация" : "Info & Policy"}
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SERVICE_FLAGS.medical && (
                <li>
                  <Link href="/medical" className="hover:text-white transition-colors">
                    {language === "AZ" ? "Müalicəvi Turizm" : language === "RU" ? "Медтуризм" : "Medical & Naftalan"}
                  </Link>
                </li>
              )}
              {SERVICE_FLAGS.mice && (
                <li>
                  <Link href="/mice" className="hover:text-white transition-colors">
                    {language === "AZ" ? "Korporativ & MICE" : language === "RU" ? "Корпоративы и MICE" : "Corporate & MICE"}
                  </Link>
                </li>
              )}
              {SERVICE_FLAGS.transfer && (
                <li>
                  <Link href="/transfer/policy" className="hover:text-white transition-colors">
                    {language === "AZ" ? "Transfer Qaydaları" : language === "RU" ? "Правила трансфера" : "Transfer Policy"}
                  </Link>
                </li>
              )}
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  {language === "AZ" ? "Şərtlər" : language === "RU" ? "Условия" : "Terms & Policy"}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  {t.nav.adminPortal}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-footer-accent mb-4">
              {t.footer.contact}
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>{siteConfig.contact.officeAddress || "Nizami Street 48, Baku"}</li>
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.whatsappPhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.supportEmail || CURRENT_BRAND.supportEmail}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.supportEmail || CURRENT_BRAND.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Centered Crisp Social Icons & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col items-center gap-5">
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-footer-navy hover:bg-sun transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={`https://t.me/${(siteConfig.contact.telegramHandle || "bakuya").replace(/^@/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-footer-navy hover:bg-sun transition-colors"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.contact.supportEmail || CURRENT_BRAND.supportEmail}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-footer-navy hover:bg-sun transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`tel:${siteConfig.contact.whatsappPhone.replace(/\s+/g, "")}`}
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-footer-navy hover:bg-sun transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>

          <p className="text-xs text-white/50 text-center">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};
