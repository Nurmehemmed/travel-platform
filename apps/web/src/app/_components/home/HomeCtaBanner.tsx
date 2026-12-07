"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/settings-context";

export const HomeCtaBanner: React.FC = () => {
  const { language, t } = useLanguage();
  const { settings: siteConfig } = useSiteSettings();

  return (
<section className="py-20 bg-brand-800">
        <div className="container-section text-center">
          <p className="section-label mb-4 text-accent-400">
            {language === "AZ"
              ? "Boutique Fərdi & Qrup Turları"
              : language === "RU"
              ? "Авторские и индивидуальные туры"
              : language === "FR"
              ? "Circuits d'Exception sur Mesure"
              : language === "AR"
              ? "رحلات سياحية خاصة وتجارب فريدة"
              : language === "DE"
              ? "Individuelle & Geführte Rundreisen"
              : "Boutique Private & Small-Group Travel"}
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            {language === "AZ"
              ? "Azərbaycanı Bizimlə Kəşf Edin"
              : language === "RU"
              ? "Откройте для себя Азербайджан с нами"
              : language === "FR"
              ? "Explorez l'Azerbaïdjan avec nous"
              : language === "AR"
              ? "استكشف أذربيجان معنا اليوم"
              : language === "DE"
              ? "Entdecken Sie Aserbaidschan mit uns"
              : "Plan Your Azerbaijan Trip"}
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
            {language === "AZ"
              ? "Bakı mütəxəssislərimizlə əlaqə saxlayın, marşrutunuzu planlaşdırın və rezervasiyanızı tez təsdiqləyin."
              : language === "RU"
              ? "Свяжитесь с нашими местными экспертами в Баку для составления индивидуальной программы, быстрого подтверждения и комфортного трансфера."
              : language === "FR"
              ? "Contactez nos spécialistes locaux à Bakou pour concevoir votre itinéraire personnalisé avec confirmation instantanée et assistance 24/7."
              : language === "AR"
              ? "تواصل مع خبرائنا المحليين في باكو لتنسيق برنامج سياحي مخصص، تأكيد فوري، وخدمة نقل مريحة على مدار الساعة."
              : language === "DE"
              ? "Kontaktieren Sie unsere lokalen Reiseexperten in Baku für eine individuelle Reiseroute, sofortige Bestätigung und perfekten Service."
              : "Talk to our Baku travel specialists to plan your itinerary, confirm dates quickly, and get 24/7 support during your trip."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#tours"
              aria-label="View all tour itineraries"
              className="rounded-full bg-accent-500 hover:bg-accent-400 text-brand-900 px-8 py-4 font-semibold text-sm transition-colors duration-200"
            >
              {language === "AZ"
                ? "Bütün Turlara Baxın"
                : language === "RU"
                ? "Посмотреть все туры"
                : language === "FR"
                ? "Voir tous les circuits"
                : language === "AR"
                ? "استعرض جميع الجولات"
                : language === "DE"
                ? "Alle Touren ansehen"
                : "View Tour Itineraries"}
            </Link>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Direct WhatsApp inquiry with travel expert"
              className="rounded-full border-2 border-white px-8 py-4 font-semibold text-sm text-white transition-colors duration-200 hover:bg-white hover:text-brand-900 flex items-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Direct
            </a>
          </div>
        </div>
      </section>
  );
};
