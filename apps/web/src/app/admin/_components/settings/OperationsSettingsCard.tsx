"use client";

import React from "react";
import { Shield } from "lucide-react";
import { AdminLanguage } from "../types";
import { SERVICE_FLAGS } from "@/lib/service-flags";

interface OperationsSettingsCardProps {
  language: AdminLanguage;
  settingsDraft: Record<string, any>;
  setSettingsDraft: React.Dispatch<React.SetStateAction<Record<string, any>>>;
}

export const OperationsSettingsCard: React.FC<OperationsSettingsCardProps> = ({
  language,
  settingsDraft,
  setSettingsDraft,
}) => {
  const isAZ = language === "AZ";

  return (
    <div className="rounded-2xl border border-sky-100/80 bg-white p-6 shadow-soft-card space-y-5">
      <div className="border-b border-sky-100/80 pb-3">
        <h3 className="font-semibold text-ink-heading text-sm flex items-center gap-2">
          <Shield className="h-4 w-4 text-cobalt" />
          <span>
            {isAZ
              ? "Əməliyyat Keçidləri və Funksiya Açarları"
              : "Operational Kill-Switches & Feature Toggles"}
          </span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          {isAZ
            ? "Əsas səhifədə və alt səhifələrdə aktiv olan müştəri modullarını idarə edin."
            : "Enable or suspend active customer-facing modules across the homepage and service pages."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-800 block">
              {isAZ ? "Üzən WhatsApp Vidceti" : "Floating WhatsApp Widget"}
            </span>
            <span className="text-[11px] text-slate-500">
              {isAZ
                ? "Aşağı sağ küncdə WhatsApp söhbət düyməsini göstər"
                : "Show bottom-right WhatsApp chat bubble"}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settingsDraft["operations_floating_whatsapp"] !== false}
            onChange={(e) =>
              setSettingsDraft((prev) => ({
                ...prev,
                operations_floating_whatsapp: e.target.checked,
              }))
            }
            className="h-4 w-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
          />
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-800 block">
              {isAZ
                ? "Üzən Xidmət Düymələri (Transfer / eSIM)"
                : "Floating Quick Services Dock"}
            </span>
            <span className="text-[11px] text-slate-500">
              {isAZ
                ? "Alt səhifələrdə aktiv xidmətlər üçün sürətli keçid kapsulunu göstər"
                : "Show subpage quick-switch capsule for active travel services"}
            </span>
          </div>
          <input
            type="checkbox"
            checked={settingsDraft["operations_floating_services"] !== false}
            onChange={(e) =>
              setSettingsDraft((prev) => ({
                ...prev,
                operations_floating_services: e.target.checked,
              }))
            }
            className="h-4 w-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
          />
        </div>

        {SERVICE_FLAGS.customItinerary && (
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800 block">
                {isAZ ? "Üzən Fərdi Marşrut Vidceti" : "Floating Custom Itinerary Pill"}
              </span>
              <span className="text-[11px] text-slate-500">
                {isAZ
                  ? "Aşağı sol küncdə 'Özəl Marşrut / VIP Tur' planlayıcı düyməsini göstər"
                  : "Show bottom-left custom tour builder pill"}
              </span>
            </div>
            <input
              type="checkbox"
              checked={settingsDraft["operations_floating_itinerary"] !== false}
              onChange={(e) =>
                setSettingsDraft((prev) => ({
                  ...prev,
                  operations_floating_itinerary: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
          </div>
        )}

        {SERVICE_FLAGS.transfer && (
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800 block">
                {isAZ ? "Aeroport Transfer Sifarişləri" : "Airport Transfer Bookings"}
              </span>
              <span className="text-[11px] text-slate-500">
                {isAZ
                  ? "Birbaşa gediş rezervasiyalarını qəbul et"
                  : "Accept direct ride reservations"}
              </span>
            </div>
            <input
              type="checkbox"
              checked={settingsDraft["operations_transfer_service"] !== false}
              onChange={(e) =>
                setSettingsDraft((prev) => ({
                  ...prev,
                  operations_transfer_service: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded text-sky-600 focus:ring-sky-500 cursor-pointer"
            />
          </div>
        )}

        {SERVICE_FLAGS.esim && (
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800 block">
                {isAZ ? "Turist eSIM Xidməti" : "Tourist eSIM Service"}
              </span>
              <span className="text-[11px] text-slate-500">
                {isAZ
                  ? "Onlayn 4G/5G turist eSIM sifarişlərini qəbul et"
                  : "Accept online 4G/5G tourist eSIM orders"}
              </span>
            </div>
            <input
              type="checkbox"
              checked={settingsDraft["operations_esim_service"] !== false}
              onChange={(e) =>
                setSettingsDraft((prev) => ({
                  ...prev,
                  operations_esim_service: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded text-purple-600 focus:ring-purple-500 cursor-pointer"
            />
          </div>
        )}

        {SERVICE_FLAGS.visa && (
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800 block">
                {isAZ ? "e-Viza Müraciət Xidməti" : "e-Visa Application Service"}
              </span>
              <span className="text-[11px] text-slate-500">
                {isAZ
                  ? "Yeni onlayn viza müraciətlərini qəbul et"
                  : "Accept new online visa submissions"}
              </span>
            </div>
            <input
              type="checkbox"
              checked={settingsDraft["operations_visa_service"] !== false}
              onChange={(e) =>
                setSettingsDraft((prev) => ({
                  ...prev,
                  operations_visa_service: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
};
