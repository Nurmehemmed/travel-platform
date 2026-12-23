"use client";

import React from "react";
import { X, Wifi, MessageCircle, QrCode } from "lucide-react";
import { EsimOrderItem, AdminLanguage } from "../types";
import { CURRENT_BRAND } from "@/lib/brand";
import { CustomSelect } from "@/components/CustomSelect";

interface EsimModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedEsim: EsimOrderItem | null;
  language: AdminLanguage;
  adminT: any;
  editEsimStatus: string;
  setEditEsimStatus: (status: any) => void;
  editEsimPaymentStatus: string;
  setEditEsimPaymentStatus: (status: string) => void;
  editEsimQrUrl: string;
  setEditEsimQrUrl: (val: string) => void;
  editEsimCost: string;
  setEditEsimCost: (val: string) => void;
  editEsimCommission: string;
  setEditEsimCommission: (val: string) => void;
  editEsimNotes: string;
  setEditEsimNotes: (val: string) => void;
  esimUpdateLoading: boolean;
  handleUpdateEsim: (e: React.FormEvent) => void;
}

export const EsimModal: React.FC<EsimModalProps> = ({
  isOpen,
  onClose,
  selectedEsim,
  language,
  editEsimStatus,
  setEditEsimStatus,
  editEsimPaymentStatus,
  setEditEsimPaymentStatus,
  editEsimQrUrl,
  setEditEsimQrUrl,
  editEsimCost,
  setEditEsimCost,
  editEsimCommission,
  setEditEsimCommission,
  editEsimNotes,
  setEditEsimNotes,
  esimUpdateLoading,
  handleUpdateEsim,
}) => {
  if (!isOpen || !selectedEsim) return null;

  const isAZ = language === "AZ";

  return (
    <div className="fixed inset-0 z-50 bg-brand-950/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-search-bar max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto modal-scrollbar border border-sky-100">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
              {isAZ ? "Turist eSIM İcrası və QR Çatdırılması" : "Tourist eSIM Fulfillment & QR Delivery"}
            </span>
            <h3 className="text-xl font-bold text-slate-900 font-mono mt-1">
              {selectedEsim.orderNumber}
            </h3>
          </div>
          <button
            onClick={() => onClose()}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Order Details */}
          <div className="space-y-3 bg-purple-50/40 p-4 rounded-2xl border border-purple-100 text-xs">
            <div className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-purple-600" />
              <span>{isAZ ? "Paket və Müştəri" : "Plan & Customer"}</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-medium">
                {isAZ ? "Seçilmiş Paket" : "Selected Plan"}
              </span>
              <span className="font-bold text-slate-900 text-sm">
                {selectedEsim.planName}
              </span>
              <span className="text-slate-600 block text-[11px]">
                {selectedEsim.dataAmountGb} GB &middot; {selectedEsim.durationDays}{" "}
                {isAZ ? "gün" : "days"}
              </span>
            </div>

            <div className="border-t border-purple-200/60 pt-2">
              <span className="text-slate-400 block text-[10px] uppercase font-medium">
                {isAZ ? "Müştəri" : "Customer"}
              </span>
              <span className="font-semibold text-slate-900 block">
                {selectedEsim.customerName}
              </span>
              <span className="text-slate-600 font-mono block">{selectedEsim.phone}</span>
              <span className="text-slate-600 block">{selectedEsim.email}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-purple-200/60 pt-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-medium">
                  {isAZ ? "Cihaz Modeli" : "Device Model"}
                </span>
                <span className="font-semibold text-slate-800">
                  {selectedEsim.deviceModel || "—"}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-medium">
                  {isAZ ? "Gəliş Tarixi" : "Arrival Date"}
                </span>
                <span className="font-semibold text-slate-800">
                  {selectedEsim.arrivalDate || (isAZ ? "Dərhal" : "Immediate")}
                </span>
              </div>
            </div>

            {selectedEsim.activationNotes && (
              <div className="border-t border-purple-200/60 pt-2">
                <span className="text-slate-400 block text-[10px] uppercase font-medium">
                  {isAZ ? "Müştəri Qeydləri" : "Activation Notes"}
                </span>
                <span className="text-slate-700 italic block">
                  {selectedEsim.activationNotes}
                </span>
              </div>
            )}

            <div className="border-t border-purple-200/60 pt-2 flex items-center justify-between">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-medium">
                  {isAZ ? "Satış Qiyməti" : "Selling Price"}
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  ${selectedEsim.priceUsd} USD
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px] uppercase font-medium">
                  {isAZ ? "Xalis Komissiya" : "Net Margin"}
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  +${editEsimCommission || selectedEsim.commissionUsd || "0.00"}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-purple-200/60">
              <a
                href={`https://wa.me/${selectedEsim.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                  `👋 Hello ${selectedEsim.customerName}! Your ${CURRENT_BRAND.name} Azerbaijan eSIM (${selectedEsim.planName} — ${selectedEsim.dataAmountGb} GB / ${selectedEsim.durationDays} days) is ready.\n• Order Ref: ${selectedEsim.orderNumber}${
                    editEsimQrUrl
                      ? `\n• QR Activation Link: ${editEsimQrUrl}`
                      : ""
                  }\nReply here anytime if you need activation help in Baku!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {isAZ ? "WhatsApp ilə QR Kod Göndər" : "Send eSIM QR via WhatsApp"}
              </a>
            </div>
          </div>

          {/* Right: Fulfillment Form */}
          <form onSubmit={handleUpdateEsim} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-ink-heading block mb-1.5">
                {isAZ ? "Sifariş Statusu" : "Order Status"}
              </label>
              <CustomSelect
                value={editEsimStatus}
                onChange={(val) => setEditEsimStatus(val as any)}
                triggerClassName="min-h-[40px] py-2 text-xs rounded-xl border-sky-100 bg-wash-input"
                options={[
                  {
                    value: "pending",
                    label: isAZ ? "Gözləmədə (QR gözləyir)" : "Pending (Awaiting QR)",
                  },
                  {
                    value: "confirmed",
                    label: isAZ ? "Təsdiqləndi (Ödənilib)" : "Confirmed (Paid)",
                  },
                  {
                    value: "delivered",
                    label: isAZ ? "Çatdırılıb (QR Göndərilib)" : "Delivered (QR Sent)",
                  },
                  {
                    value: "cancelled",
                    label: isAZ ? "Ləğv edildi" : "Cancelled",
                  },
                ]}
              />
            </div>

            <div>
              <label className="font-semibold text-ink-heading block mb-1.5">
                {isAZ ? "Ödəniş Statusu" : "Payment Status"}
              </label>
              <CustomSelect
                value={editEsimPaymentStatus}
                onChange={(val) => setEditEsimPaymentStatus(String(val))}
                triggerClassName="min-h-[40px] py-2 text-xs rounded-xl border-sky-100 bg-wash-input"
                options={[
                  { value: "pending", label: isAZ ? "Gözləmədə" : "Pending" },
                  { value: "paid", label: isAZ ? "Ödənilib" : "Paid" },
                  { value: "refunded", label: isAZ ? "Geri qaytarıldı" : "Refunded" },
                ]}
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1 flex items-center gap-1">
                <QrCode className="h-3.5 w-3.5 text-purple-600" />
                <span>{isAZ ? "QR Kod / Aktivasiya Linki URL" : "QR Code / Activation URL"}</span>
              </label>
              <input
                type="text"
                placeholder="https://... or LPA:1$..."
                value={editEsimQrUrl}
                onChange={(e) => setEditEsimQrUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  {isAZ ? "Maya Dəyəri ($)" : "Wholesale Cost ($)"}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={editEsimCost}
                  onChange={(e) => {
                    const nextCost = e.target.value;
                    setEditEsimCost(nextCost);
                    const sell = parseFloat(selectedEsim.priceUsd);
                    const costNum = parseFloat(nextCost);
                    if (!isNaN(sell) && !isNaN(costNum)) {
                      setEditEsimCommission((sell - costNum).toFixed(2));
                    }
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none font-mono"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  {isAZ ? "Komissiya ($)" : "Commission ($)"}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={editEsimCommission}
                  onChange={(e) => setEditEsimCommission(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none font-mono"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                {isAZ ? "Admin Qeydləri" : "Admin Notes"}
              </label>
              <textarea
                rows={3}
                placeholder={isAZ ? "ICCID, provayder qeydləri..." : "ICCID, supplier ref, delivery notes..."}
                value={editEsimNotes}
                onChange={(e) => setEditEsimNotes(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={esimUpdateLoading}
                className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-cobalt hover:bg-cobalt-hover shadow-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {esimUpdateLoading
                  ? isAZ
                    ? "Yadda saxlanılır..."
                    : "Saving..."
                  : isAZ
                  ? "eSIM Sifarişini Yenilə"
                  : "Save & Update eSIM Order"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
