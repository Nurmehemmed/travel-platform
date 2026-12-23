"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Compass,
  CalendarCheck,
  FileText,
  Car,
  Wifi,
  Users,
  MapPin,
  ScrollText,
  Sliders,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import type {
  TabType,
  AdminStats,
  TourItem,
  VisaItem,
  TransferItem,
  EsimOrderItem,
  UserItem,
  DestinationItem,
  AuditLogItem,
} from "./types";
import { BrandLogo } from "@/components/BrandLogo";
import { SERVICE_FLAGS } from "@/lib/service-flags";

interface AdminSidebarProps {
  adminT: any;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  setSearchQuery: (query: string) => void;
  stats: AdminStats;
  tours: TourItem[];
  visasList: VisaItem[];
  transfersList: TransferItem[];
  esimsList: EsimOrderItem[];
  usersList: UserItem[];
  destinationsList: DestinationItem[];
  auditLogs: AuditLogItem[];
  handleLogout: () => Promise<void>;
}

export function AdminSidebar({
  adminT,
  activeTab,
  setActiveTab,
  setSearchQuery,
  stats,
  tours,
  visasList,
  transfersList,
  esimsList,
  usersList,
  destinationsList,
  auditLogs,
  handleLogout,
}: AdminSidebarProps) {
  const pendingToursCount = stats.pendingTourReservations ?? stats.pendingBookings;

  const tabs: Array<{
    id: TabType;
    label: string;
    icon: any;
    count?: number | undefined;
    badge?: string | undefined;
  }> = [
    { id: "overview", label: adminT.sidebar.overview, icon: LayoutDashboard },
    { id: "tours", label: adminT.sidebar.tours, icon: Compass, count: tours.length },
    {
      id: "bookings",
      label: adminT.sidebar.bookings,
      icon: CalendarCheck,
      badge: pendingToursCount > 0 ? `${pendingToursCount} ${adminT.sidebar.newBadge}` : undefined,
    },
    { id: "destinations", label: adminT.sidebar.destinations, icon: MapPin, count: destinationsList.length },
    ...(SERVICE_FLAGS.transfer
      ? [
          {
            id: "transfers" as TabType,
            label: adminT.sidebar.transfers,
            icon: Car,
            badge:
              transfersList.filter((t) => t.status === "pending").length > 0
                ? `${transfersList.filter((t) => t.status === "pending").length} ${adminT.sidebar.newBadge}`
                : undefined,
            count: transfersList.length,
          },
        ]
      : []),
    ...(SERVICE_FLAGS.esim
      ? [
          {
            id: "esims" as TabType,
            label: adminT.sidebar.esims,
            icon: Wifi,
            badge:
              esimsList.filter((o) => o.status === "pending").length > 0
                ? `${esimsList.filter((o) => o.status === "pending").length} ${adminT.sidebar.newBadge}`
                : undefined,
            count: esimsList.length,
          },
        ]
      : []),
    ...(SERVICE_FLAGS.visa
      ? [
          {
            id: "visas" as TabType,
            label: adminT.sidebar.visas,
            icon: FileText,
            badge:
              visasList.filter((v) => v.status === "received").length > 0
                ? `${visasList.filter((v) => v.status === "received").length} ${adminT.sidebar.newBadge}`
                : undefined,
            count: visasList.length,
          },
        ]
      : []),
    { id: "users", label: adminT.sidebar.users, icon: Users, count: usersList.length },
    {
      id: "audit",
      label: adminT.sidebar.audit,
      icon: ScrollText,
      count: auditLogs.length > 0 ? auditLogs.length : undefined,
    },
    { id: "settings", label: adminT.sidebar.settings, icon: Sliders },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 flex flex-col justify-between bg-white border-b md:border-b-0 md:border-e border-sky-100/80 shadow-2xs md:min-h-screen">
      <div>
        {/* Brand Header with subtle sunlit sky top wash */}
        <div className="px-5 py-4 border-b border-sky-100/80 bg-gradient-to-b from-wash-heroBot/70 to-white flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 group" aria-label="Home">
            <BrandLogo variant="dark" showTagline={false} />
          </Link>
          <span className="rounded-full bg-wash-sky text-cobalt px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shrink-0">
            Admin
          </span>
        </div>

        {/* Navigation Links — Horizontal scrollable pill bar on mobile, airy editorial list on desktop */}
        <nav className="p-2.5 sm:p-3.5 flex md:flex-col overflow-x-auto md:overflow-x-visible gap-1.5 md:gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearchQuery("");
                }}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 md:shrink md:w-full ${
                  isActive
                    ? "bg-cobalt text-white shadow-soft-card"
                    : "text-ink-primary hover:text-cobalt hover:bg-wash-input"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-sun" : "text-cobalt/75"
                    }`}
                  />
                  <span>{tab.label}</span>
                </div>

                {tab.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-sun text-brand-950"
                        : "bg-sun/25 text-brand-950"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
                {tab.count !== undefined && !tab.badge && (
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? "text-white/80" : "text-ink-muted"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Workspace Footer */}
      <div className="hidden md:block p-4 border-t border-sky-100/80 space-y-2.5 bg-wash-mist/40">
        <div className="p-3 rounded-2xl bg-white border border-sky-100/80 shadow-2xs flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white bg-cobalt shrink-0">
            ADM
          </div>
          <div className="truncate">
            <p className="text-xs font-semibold text-ink-heading truncate">
              {adminT.sidebar.adminTeam}
            </p>
            <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              {adminT.sidebar.liveDb}
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-medium text-ink-primary hover:text-cobalt bg-white border border-slate-200 hover:border-cobalt/40 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {adminT.sidebar.backToSite}
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-medium text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200/70 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          {adminT.sidebar.signOut}
        </button>
      </div>
    </aside>
  );
}
