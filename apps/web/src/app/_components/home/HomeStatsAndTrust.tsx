"use client";

import React from "react";
import { Landmark, Lock, MessageCircle, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export const HomeStatsAndTrust: React.FC = () => {
  const { language } = useLanguage();

  const trustBadges = [
    {
      icon: Landmark,
      text:
        language === "AZ"
          ? "Rəsmi ASAN e-Viza Tərəfdaşı"
          : language === "RU"
          ? "Официальный партнёр ASAN e-Visa"
          : language === "AR"
          ? "شريك رسمي لتأشيرة ASAN"
          : "Official ASAN e-Visa Partner",
    },
    {
      icon: Lock,
      text:
        language === "AZ"
          ? "SSL Şifrəli & Təhlükəsiz Ödəniş"
          : language === "RU"
          ? "SSL защита и безопасная оплата"
          : language === "AR"
          ? "SSL آمن ومدفوعات مشفرة"
          : "SSL Secured & Safe Payments",
    },
    {
      icon: MessageCircle,
      text:
        language === "AZ"
          ? "24/7 VIP WhatsApp Dəstəyi"
          : language === "RU"
          ? "Поддержка 24/7 в WhatsApp"
          : language === "AR"
          ? "دعم واتساب VIP على مدار الساعة"
          : "24/7 WhatsApp Operations Desk",
    },
    {
      icon: BadgeCheck,
      text:
        language === "AZ"
          ? "Lisenziyalı Azərbaycan Turizm Agentliyi"
          : language === "RU"
          ? "Лицензированное туристическое агентство"
          : language === "AR"
          ? "وكالة سياحية معتمدة"
          : "Licensed Azerbaijan Tourism Agency",
    },
  ];

  return (
    <div className="overflow-hidden border-y border-white/10 bg-brand-900">
      <div className="container-section">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-3.5">
          {trustBadges.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-center gap-2 text-[11px] text-white/75 whitespace-nowrap">
                <Icon className="h-3.5 w-3.5 text-accent-400 shrink-0" />
                <span>{item.text}</span>
                {i < trustBadges.length - 1 && <span className="hidden md:inline text-white/20 ms-4">|</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
