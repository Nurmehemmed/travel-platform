"use client";

import React from "react";
import { SubpageNavbar } from "@/components/SubpageNavbar";
import { useLanguage } from "@/lib/i18n";

interface TransferBookHeaderProps {
  isScrolled?: boolean;
}

export const TransferBookHeader: React.FC<TransferBookHeaderProps> = () => {
  const { t } = useLanguage();

  return (
    <SubpageNavbar
      backHref="/transfer"
      backLabel={t.transferPage.headerBadge}
      badge={t.transferPage.headerBadge}
      showCurrency={false}
    />
  );
};
