"use client";

import React from "react";
import {
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Wifi,
  QrCode,
  Smartphone,
} from "lucide-react";
import { EsimOrderItem, AdminLanguage } from "./types";
import { CURRENT_BRAND } from "@/lib/brand";

interface EsimsTabProps {
  language: AdminLanguage;
  adminT: any;
  esimsList: EsimOrderItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  esimStatusFilter: string;
  setEsimStatusFilter: (st: string) => void;
  handleOpenEsimModal: (order: EsimOrderItem) => void;
}

export const EsimsTab: React.FC<EsimsTabProps> = ({
  language,
  adminT,
  esimsList,
  searchQuery,
  setSearchQuery,
  esimStatusFilter,
  setEsimStatusFilter,
  handleOpenEsimModal,
}) => {
  const isAZ = language === "AZ";

  const totalNetCommission = esimsList
    .filter((o) => o.status === "confirmed" || o.status === "delivered" || o.paymentStatus === "paid")
    .reduce((acc, o) => acc + (parseFloat(o.commissionUsd || "0") || 0), 0);

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-sky-100/80 shadow-soft-card">
          <span className="text-[11px] font-semibold text-ink-muted uppercase tracking-wider">
            {isAZ ? "Cəmi eSIM Sifarişləri" : "Total eSIM Orders"}
          </span>
          <p className="text-2xl font-bold text-ink-heading mt-1">
            {esimsList.length}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sky-100/80 shadow-soft-card">
          <span className="text-[11px] font-semibold text-sun-warm uppercase tracking-wider">
            {isAZ ? "QR Gözləyən / Yeni" : "Pending QR Delivery"}
          </span>
          <p className="text-2xl font-bold text-sun-warm mt-1">
            {esimsList.filter((o) => o.status === "pending").length}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sky-100/80 shadow-soft-card">
          <span className="text-[11px] font-semibold text-purple-600 uppercase tracking-wider">
            {isAZ ? "Təsdiqlənmiş / Çatdırılıb" : "Confirmed / Delivered"}
          </span>
          <p className="text-2xl font-bold text-purple-600 mt-1">
            {esimsList.filter((o) => o.status === "confirmed" || o.status === "delivered").length}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-sky-100/80 shadow-soft-card">
          <span className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
            {isAZ ? "Xalis Komissiya (USD)" : "Net Margin (USD)"}
          </span>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            +${totalNetCommission.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-sky-100/80 shadow-soft-card flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full md:w-80 rounded-xl bg-wash-input border border-sky-100 focus-within:border-cobalt focus-within:bg-white transition-colors px-3 py-2">
          <Search className="h-4 w-4 text-ink-muted shrink-0" />
          <input
            type="text"
            placeholder={adminT.esimsTab.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-xs text-ink-heading placeholder:text-ink-muted outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {["all", "pending", "confirmed", "delivered", "cancelled"].map((st) => (
            <button
              key={st}
              onClick={() => setEsimStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize transition-all cursor-pointer ${
                esimStatusFilter === st
                  ? "bg-cobalt text-white shadow-2xs"
                  : "bg-wash-input text-ink-primary hover:bg-wash-sky hover:text-cobalt"
              }`}
            >
              {st === "all"
                ? adminT.actions.filterAll
                : adminT.status[st as keyof typeof adminT.status] || st}
            </button>
          ))}
        </div>
      </div>

      {/* eSIM Orders Table */}
      <div className="rounded-2xl bg-white border border-sky-100/80 shadow-soft-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-sky-100/80 bg-wash-input/80 text-[11px] font-semibold text-ink-muted uppercase tracking-wider">
                <th className="py-3 px-4">{adminT.esimsTab.colOrder}</th>
                <th className="py-3 px-4">{adminT.esimsTab.colCustomer}</th>
                <th className="py-3 px-4">{adminT.esimsTab.colPlan}</th>
                <th className="py-3 px-4">{adminT.esimsTab.colPricing}</th>
                <th className="py-3 px-4">{adminT.esimsTab.colStatus}</th>
                <th className="py-3 px-4 text-right">{adminT.esimsTab.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {esimsList
                .filter((o) => {
                  const matchesStatus =
                    esimStatusFilter === "all" || o.status === esimStatusFilter;
                  const q = searchQuery.toLowerCase().trim();
                  const matchesQuery =
                    !q ||
                    o.orderNumber.toLowerCase().includes(q) ||
                    o.customerName.toLowerCase().includes(q) ||
                    o.email.toLowerCase().includes(q) ||
                    o.phone.toLowerCase().includes(q) ||
                    o.planName.toLowerCase().includes(q) ||
                    (o.deviceModel && o.deviceModel.toLowerCase().includes(q));
                  return matchesStatus && matchesQuery;
                })
                .map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-mono font-bold text-slate-900 block text-xs">
                        {order.orderNumber}
                      </span>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                      {order.qrCodeUrl && (
                        <span className="inline-flex items-center gap-1 rounded bg-purple-50 border border-purple-200 px-1.5 py-0.5 text-[9px] font-bold text-purple-700 mt-1">
                          <QrCode className="h-2.5 w-2.5" />
                          {isAZ ? "QR Hazır" : "QR Ready"}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-slate-900 block">
                        {order.customerName}
                      </span>
                      <span className="text-[11px] text-slate-500 block font-mono">
                        {order.phone}
                      </span>
                      <span className="text-[10px] text-slate-400 block">{order.email}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <Wifi className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                        <span className="font-bold text-slate-900">{order.planName}</span>
                      </div>
                      <span className="text-[11px] text-slate-600 block mt-0.5">
                        {order.dataAmountGb} GB &middot; {order.durationDays}{" "}
                        {isAZ ? "gün" : "days"}
                      </span>
                      <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-400">
                        {order.deviceModel && (
                          <span className="inline-flex items-center gap-0.5">
                            <Smartphone className="h-2.5 w-2.5" /> {order.deviceModel}
                          </span>
                        )}
                        {order.arrivalDate && (
                          <span>📅 {order.arrivalDate}</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-bold text-slate-900 block">
                        ${parseFloat(order.priceUsd).toFixed(2)}
                      </span>
                      {(order.costPriceUsd || order.commissionUsd) && (
                        <span className="text-[10px] text-emerald-700 font-semibold block">
                          {isAZ ? "Gəlir" : "Net"}: +${parseFloat(order.commissionUsd || "0").toFixed(2)}
                        </span>
                      )}
                      {order.paymentStatus === "paid" ? (
                        <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded mt-0.5">
                          {isAZ ? "✓ Ödənilib" : "✓ Paid"}
                        </span>
                      ) : order.paymentStatus === "refunded" ? (
                        <span className="inline-block text-[10px] font-bold text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded mt-0.5">
                          {adminT.status.refunded}
                        </span>
                      ) : (
                        <span className="inline-block text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded mt-0.5">
                          {adminT.status.pending}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      {order.status === "pending" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                          <Clock className="h-3 w-3" /> {adminT.status.pending}
                        </span>
                      )}
                      {order.status === "confirmed" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200 px-2.5 py-1 text-[11px] font-bold text-sky-800">
                          <CheckCircle2 className="h-3 w-3" /> {adminT.status.confirmed}
                        </span>
                      )}
                      {order.status === "delivered" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                          <QrCode className="h-3 w-3" /> {adminT.status.delivered}
                        </span>
                      )}
                      {order.status === "cancelled" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2.5 py-1 text-[11px] font-bold text-red-800">
                          <AlertCircle className="h-3 w-3" /> {adminT.status.cancelled}
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`https://wa.me/${order.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                            `Hello ${order.customerName}! Your ${CURRENT_BRAND.name} Azerbaijan eSIM (${order.planName}, Ref: ${order.orderNumber}) is ready.${
                              order.qrCodeUrl ? `\nActivation QR Link: ${order.qrCodeUrl}` : ""
                            }`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={isAZ ? "WhatsApp ilə QR Göndər" : "Send Activation via WhatsApp"}
                          className="p-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                        </a>
                        <button
                          onClick={() => handleOpenEsimModal(order)}
                          className="rounded-xl px-3 py-1.5 text-xs font-semibold text-white bg-cobalt hover:bg-cobalt-hover shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {adminT.esimsTab.manageBtn}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {esimsList.length === 0 && (
            <div className="py-12 text-center text-xs text-slate-500">
              {adminT.esimsTab.noEsims}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
