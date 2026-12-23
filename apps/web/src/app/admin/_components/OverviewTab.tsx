"use client";

import {
  DollarSign,
  TrendingUp,
  CalendarCheck,
  Clock,
  Compass,
  MapPin,
  Car,
  Wifi,
  FileText,
  ArrowRight,
} from "lucide-react";
import type {
  AdminLanguage,
  AdminStats,
  BookingItem,
  TourItem,
  TourReservationItem,
  DestinationItem,
  TransferItem,
  EsimOrderItem,
  VisaItem,
  TabType,
} from "./types";
import { SERVICE_FLAGS } from "@/lib/service-flags";

interface OverviewTabProps {
  language: AdminLanguage;
  adminT: any;
  stats: AdminStats;
  tours: TourItem[];
  destinationsList: DestinationItem[];
  transfersList: TransferItem[];
  esimsList: EsimOrderItem[];
  visasList: VisaItem[];
  tourReservationsList: TourReservationItem[];
  recentBookings: BookingItem[];
  setActiveTab: (tab: TabType) => void;
  handleOpenTourResModal: (res: TourReservationItem) => void;
  handleUpdateBookingStatus: (bookingId: string, status: string) => Promise<void>;
}

export function OverviewTab({
  language,
  adminT,
  stats,
  tours,
  destinationsList,
  transfersList,
  esimsList,
  visasList,
  tourReservationsList,
  recentBookings,
  setActiveTab,
  handleOpenTourResModal,
  handleUpdateBookingStatus,
}: OverviewTabProps) {
  const isAZ = language === "AZ";

  const activeSections = [
    {
      id: "tours" as TabType,
      title: isAZ ? "Turlar və Təcrübələr" : "Tours & Experiences",
      subtitle: isAZ ? "Əsas səhifədəki populyar turlar" : "Homepage popular tour catalog",
      metric: `${stats.activeTours} / ${tours.length}`,
      badge: isAZ ? "Aktiv tur" : "Active tours",
      icon: Compass,
      tileClass: "bg-wash-sky text-cobalt",
    },
    {
      id: "destinations" as TabType,
      title: isAZ ? "İstiqamətlər" : "Destinations",
      subtitle: isAZ ? "Azərbaycan regionları" : "Featured Azerbaijan regions",
      metric: `${destinationsList.length}`,
      badge: isAZ ? "Region" : "Regions",
      icon: MapPin,
      tileClass: "bg-wash-lavender text-cobalt",
    },
    ...(SERVICE_FLAGS.transfer
      ? [
          {
            id: "transfers" as TabType,
            title: isAZ ? "Aeroport Transferi" : "Airport Transfers",
            subtitle: isAZ ? "GYD / GJA / NAJ transferlər" : "24/7 GYD, GJA & NAJ pickups",
            metric: `${transfersList.length}`,
            badge:
              transfersList.filter((t) => t.status === "pending").length > 0
                ? `${transfersList.filter((t) => t.status === "pending").length} ${isAZ ? "gözləyir" : "pending"}`
                : isAZ
                ? "Hamısı icrada"
                : "Up to date",
            icon: Car,
            tileClass: "bg-sky-50 text-cobalt-bright",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.esim
      ? [
          {
            id: "esims" as TabType,
            title: isAZ ? "Turist eSIM" : "Tourist eSIM",
            subtitle: isAZ ? "4G/5G QR internet paketləri" : "4G/5G tourist data & QR",
            metric: `${esimsList.length}`,
            badge:
              esimsList.filter((o) => o.status === "pending").length > 0
                ? `${esimsList.filter((o) => o.status === "pending").length} ${isAZ ? "QR gözləyir" : "pending QR"}`
                : isAZ
                ? "Hamısı hazırdır"
                : "Up to date",
            icon: Wifi,
            tileClass: "bg-purple-50 text-purple-600",
          },
        ]
      : []),
    ...(SERVICE_FLAGS.visa
      ? [
          {
            id: "visas" as TabType,
            title: isAZ ? "e-Viza İcrası" : "e-Visa Processing",
            subtitle: isAZ ? "ASAN rəsmi e-Viza növbəsi" : "Official ASAN e-Visa queue",
            metric: `${visasList.length}`,
            badge:
              visasList.filter((v) => v.status === "received").length > 0
                ? `${visasList.filter((v) => v.status === "received").length} ${isAZ ? "yeni" : "new"}`
                : isAZ
                ? "Hamısı icrada"
                : "Up to date",
            icon: FileText,
            tileClass: "bg-emerald-50 text-emerald-600",
          },
        ]
      : []),
  ];

  const recentDirectReservations = tourReservationsList.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Top KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl p-5 border border-sky-100/80 bg-white shadow-soft-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
              {adminT.stats.totalRevenue}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-ink-heading">
              ${stats.totalRevenue.toFixed(2)}
            </h3>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> {adminT.stats.allTimeGross}
            </p>
          </div>
        </div>

        <div className="rounded-2xl p-5 border border-sky-100/80 bg-white shadow-soft-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
              {adminT.stats.totalBookings}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-wash-sky text-cobalt">
              <CalendarCheck className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-ink-heading">
              {stats.totalBookings}
            </h3>
            <p className="text-[11px] text-ink-muted mt-1">
              {isAZ ? "Bütün aktiv xidmətlər üzrə" : "Across all active services"}
            </p>
          </div>
        </div>

        <div
          className={`rounded-2xl p-5 border bg-white shadow-soft-card flex flex-col justify-between ${
            stats.pendingBookings > 0 ? "border-sun/70" : "border-sky-100/80"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
              {adminT.stats.pendingBookings}
            </span>
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                stats.pendingBookings > 0
                  ? "bg-amber-50 text-sun-warm"
                  : "bg-wash-input text-ink-muted"
              }`}
            >
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-ink-heading">
              {stats.pendingBookings}
            </h3>
            <p
              className={`text-[11px] font-semibold mt-1 ${
                stats.pendingBookings > 0 ? "text-sun-warm" : "text-ink-muted"
              }`}
            >
              {stats.pendingBookings > 0 ? adminT.stats.needsReview : adminT.status.completed}
            </p>
          </div>
        </div>

        <div className="rounded-2xl p-5 border border-sky-100/80 bg-white shadow-soft-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">
              {adminT.stats.activeTours}
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-wash-lavender text-cobalt">
              <Compass className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-ink-heading">
              {stats.activeTours} / {tours.length}
            </h3>
            <p className="text-[11px] text-cobalt font-semibold mt-1">
              {adminT.stats.liveInCatalog}
            </p>
          </div>
        </div>
      </div>

      {/* Main Page Active Sections Quick Access */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-sm text-ink-heading">
              {isAZ ? "Əsas Səhifə Bölmələri" : "Live Main-Page Sections"}
            </h2>
            <p className="text-xs text-ink-muted">
              {isAZ
                ? "Əsas səhifədə aktiv olan xidmət və bölmələrin idarəetməsi"
                : "Manage every catalog and service currently live on the homepage"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveTab(sec.id)}
                className="group text-left rounded-2xl border border-sky-100/80 bg-white p-4 shadow-soft-card hover:border-cobalt/35 transition-all cursor-pointer flex flex-col justify-between gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${sec.tileClass}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-wash-input text-ink-primary px-2.5 py-0.5 text-[10px] font-semibold">
                    {sec.badge}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-sm text-ink-heading group-hover:text-cobalt transition-colors">
                      {sec.title}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-cobalt group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-[11px] text-ink-muted mt-0.5">{sec.subtitle}</p>
                  <p className="text-lg font-bold text-ink-heading mt-2">
                    {sec.metric}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Homepage Direct Tour Reservations */}
      <div className="rounded-2xl border border-sky-100/80 bg-white shadow-soft-card overflow-hidden">
        <div className="p-5 border-b border-sky-100/80 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-base text-ink-heading">
              {isAZ ? "Son Birbaşa Tur Rezervasiyaları" : "Recent Direct Tour Reservations"}
            </h2>
            <p className="text-xs text-ink-muted mt-0.5">
              {isAZ
                ? "Əsas səhifədən daxil olan son sifarişlər"
                : "Latest tour inquiries submitted directly from the homepage"}
            </p>
          </div>
          <button
            onClick={() => setActiveTab("bookings")}
            className="text-xs font-semibold text-cobalt hover:text-cobalt-hover hover:underline cursor-pointer"
          >
            {adminT.overviewTab.viewAll}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-wash-input/80 text-ink-muted font-semibold border-b border-sky-100/80">
              <tr>
                <th className="px-6 py-3.5">{adminT.overviewTab.colCustomer}</th>
                <th className="px-6 py-3.5">{adminT.overviewTab.colTour}</th>
                <th className="px-6 py-3.5">{adminT.overviewTab.colGuests}</th>
                <th className="px-6 py-3.5">{adminT.overviewTab.colTotal}</th>
                <th className="px-6 py-3.5">{adminT.overviewTab.colStatus}</th>
                <th className="px-6 py-3.5 text-right">{adminT.overviewTab.colAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentDirectReservations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-ink-muted">
                    {adminT.overviewTab.noBookings}
                  </td>
                </tr>
              ) : (
                recentDirectReservations.map((r) => (
                  <tr key={r.id} className="hover:bg-wash-input/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-ink-heading">{r.travelerName}</p>
                      <p className="text-[11px] text-ink-muted font-mono">
                        {r.reservationNumber} &middot; {r.tourDate}
                      </p>
                    </td>
                    <td className="px-6 py-4 font-medium text-ink-primary max-w-[220px] truncate">
                      {r.tourTitle}
                    </td>
                    <td className="px-6 py-4 text-ink-muted">
                      {r.guests}{" "}
                      {r.guests > 1
                        ? adminT.overviewTab.travelerPlural
                        : adminT.overviewTab.travelerSingular}
                    </td>
                    <td className="px-6 py-4 font-bold text-ink-heading">
                      ${parseFloat(r.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          r.status === "confirmed" || r.status === "completed"
                            ? "bg-emerald-50 text-emerald-700"
                            : r.status === "pending"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-coral-soft text-coral"
                        }`}
                      >
                        {adminT.status[r.status as keyof typeof adminT.status] || r.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleOpenTourResModal(r)}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-cobalt hover:bg-cobalt-hover text-white transition-colors cursor-pointer"
                      >
                        {isAZ ? "İdarə Et" : "Manage"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Registered Account Bookings (shown when present) */}
      {recentBookings.length > 0 && (
        <div className="rounded-2xl border border-sky-100/80 bg-white shadow-soft-card overflow-hidden">
          <div className="p-5 border-b border-sky-100/80 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-base text-ink-heading">
                {adminT.overviewTab.title}
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                {adminT.overviewTab.subtitle}
              </p>
            </div>
            <button
              onClick={() => setActiveTab("bookings")}
              className="text-xs font-semibold text-cobalt hover:text-cobalt-hover hover:underline cursor-pointer"
            >
              {adminT.overviewTab.viewAll}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-wash-input/80 text-ink-muted font-semibold border-b border-sky-100/80">
                <tr>
                  <th className="px-6 py-3.5">{adminT.overviewTab.colCustomer}</th>
                  <th className="px-6 py-3.5">{adminT.overviewTab.colTour}</th>
                  <th className="px-6 py-3.5">{adminT.overviewTab.colGuests}</th>
                  <th className="px-6 py-3.5">{adminT.overviewTab.colTotal}</th>
                  <th className="px-6 py-3.5">{adminT.overviewTab.colStatus}</th>
                  <th className="px-6 py-3.5 text-right">{adminT.overviewTab.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-wash-input/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-ink-heading">{b.userName || adminT.overviewTab.guest}</p>
                      <p className="text-[11px] text-ink-muted">{b.userEmail}</p>
                    </td>
                    <td className="px-6 py-4 font-medium text-ink-primary max-w-[220px] truncate">
                      {b.tourTitle || adminT.overviewTab.customTour}
                    </td>
                    <td className="px-6 py-4 text-ink-muted">
                      {b.travelerCount} {b.travelerCount > 1 ? adminT.overviewTab.travelerPlural : adminT.overviewTab.travelerSingular}
                    </td>
                    <td className="px-6 py-4 font-bold text-ink-heading">
                      ${parseFloat(b.totalPrice).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          b.status === "confirmed"
                            ? "bg-emerald-50 text-emerald-700"
                            : b.status === "pending"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-coral-soft text-coral"
                        }`}
                      >
                        {adminT.status[b.status as keyof typeof adminT.status] || b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {b.status === "pending" ? (
                        <button
                          onClick={() => handleUpdateBookingStatus(b.id, "confirmed")}
                          className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                          {adminT.overviewTab.confirm}
                        </button>
                      ) : (
                        <span className="text-ink-muted text-[11px]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
