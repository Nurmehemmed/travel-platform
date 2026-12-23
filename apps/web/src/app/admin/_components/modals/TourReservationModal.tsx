"use client";

import React from "react";
import { X, MessageCircle } from "lucide-react";
import { TourReservationItem, AdminLanguage } from "../types";
import { CURRENT_BRAND } from "@/lib/brand";
import { CustomSelect } from "@/components/CustomSelect";

interface TourReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTourRes: TourReservationItem | null;
  language: AdminLanguage;
  adminT: any;
  editTourResStatus: string;
  setEditTourResStatus: (status: any) => void;
  editGuideName: string;
  setEditGuideName: (val: string) => void;
  editGuidePhone: string;
  setEditGuidePhone: (val: string) => void;
  editTourResNotes: string;
  setEditTourResNotes: (val: string) => void;
  tourResUpdateLoading: boolean;
  handleUpdateTourRes: (e: React.FormEvent) => void;
}

export const TourReservationModal: React.FC<TourReservationModalProps> = ({
  isOpen,
  onClose,
  selectedTourRes,
  language,
  adminT,
  editTourResStatus,
  setEditTourResStatus,
  editGuideName,
  setEditGuideName,
  editGuidePhone,
  setEditGuidePhone,
  editTourResNotes,
  setEditTourResNotes,
  tourResUpdateLoading,
  handleUpdateTourRes,
}) => {
  if (!isOpen || !selectedTourRes) return null;

  return (
        <div className="fixed inset-0 z-50 bg-brand-950/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-search-bar max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto modal-scrollbar border border-sky-100">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                  {language === "AZ"
                    ? "Tur Bələdçisi və Tarix Təyinatı"
                    : "Tour Guide & Date Assignment"}
                </span>
                <h3 className="text-xl font-bold text-slate-900 font-mono mt-1">
                  {selectedTourRes.reservationNumber}
                </h3>
              </div>
              <button
                onClick={() => onClose()}
                className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Reservation Summary */}
              <div className="space-y-3 bg-amber-50/40 p-4 rounded-2xl border border-amber-200/60 text-xs">
                <div className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-1">
                  {language === "AZ"
                    ? "Tur Rezervasiya Təfərrüatları"
                    : "Tour Request Details"}
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-medium">
                    {language === "AZ" ? "Tur Təcrübəsi" : "Tour Experience"}
                  </span>
                  <span className="font-bold text-slate-900 text-sm">
                    {selectedTourRes.tourTitle}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-medium">
                      {language === "AZ" ? "Seçilmiş Tarix" : "Preferred Date"}
                    </span>
                    <span className="font-semibold text-slate-800">
                      📅 {selectedTourRes.tourDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-medium">
                      {language === "AZ" ? "Qrup Ölçüsü" : "Party Size"}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {selectedTourRes.guests} {language === "AZ" ? "Qonaq" : "Guests"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-amber-200/60 pt-2">
                  <span className="text-slate-400 block text-[10px] uppercase font-medium">
                    {language === "AZ" ? "Əsas Səyahətçi" : "Lead Traveler"}
                  </span>
                  <span className="font-semibold text-slate-900 block">
                    {selectedTourRes.travelerName}
                  </span>
                  <span className="text-slate-600 font-mono block">
                    {selectedTourRes.phoneNumber}
                  </span>
                </div>

                <div className="border-t border-amber-200/60 pt-2 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-medium">
                      {language === "AZ" ? "Qrup Qiyməti" : "Group Rate"}
                    </span>
                    <span className="text-base font-extrabold text-slate-900">
                      ${selectedTourRes.price} USD
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px] uppercase font-medium">
                      {language === "AZ" ? "Ödəniş Vəziyyəti" : "Payment Status"}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {selectedTourRes.paymentStatus === "deposit_paid"
                        ? "💳 Deposit Paid"
                        : selectedTourRes.paymentStatus === "paid"
                        ? "✅ Paid 100%"
                        : "💵 On Arrival"}
                    </span>
                  </div>
                </div>

                {(selectedTourRes.depositAmount || selectedTourRes.remainingAmount) && (
                  <div className="bg-white/80 p-2.5 rounded-xl border border-amber-200/80 space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-600 font-medium">Deposit Received:</span>
                      <span className="font-bold text-sky-800">${selectedTourRes.depositAmount || "0.00"}</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-600 font-medium">Balance to Collect on Tour:</span>
                      <span className="font-bold text-amber-900">${selectedTourRes.remainingAmount || selectedTourRes.price}</span>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-amber-200/60">
                  <a
                    href={`https://wa.me/${selectedTourRes.phoneNumber.replace(
                      /\D/g,
                      ""
                    )}?text=${encodeURIComponent(
                      `Hello ${selectedTourRes.travelerName}! This is ${CURRENT_BRAND.name} regarding your tour reservation for "${selectedTourRes.tourTitle}" on ${selectedTourRes.tourDate} (Ref: ${selectedTourRes.reservationNumber}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {language === "AZ"
                      ? "Səyahətçi ilə WhatsApp-da Əlaqə Saxla"
                      : "Chat with Traveler on WhatsApp"}
                  </a>
                </div>
              </div>

              {/* Right: Guide Assignment Form */}
              <form onSubmit={handleUpdateTourRes} className="space-y-4 text-xs">
                <div>
                  <label className="font-semibold text-ink-heading block mb-1.5">
                    {language === "AZ" ? "Rezervasiya Statusu" : "Reservation Status"}
                  </label>
                  <CustomSelect
                    value={editTourResStatus}
                    onChange={(val) => setEditTourResStatus(val as any)}
                    triggerClassName="min-h-[40px] py-2 text-xs rounded-xl border-sky-100 bg-wash-input"
                    options={[
                      {
                        value: "pending",
                        label: language === "AZ" ? "Baxış Gözlənilir" : "Pending Review",
                      },
                      {
                        value: "confirmed",
                        label:
                          language === "AZ"
                            ? "Təsdiqləndi (Bələdçi Təyin Edildi)"
                            : "Confirmed (Guide Assigned)",
                      },
                      {
                        value: "completed",
                        label: language === "AZ" ? "Tamamlandı" : "Completed",
                      },
                      {
                        value: "cancelled",
                        label: language === "AZ" ? "Ləğv edildi" : "Cancelled",
                      },
                    ]}
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    {language === "AZ"
                      ? "Təyin Edilən Bələdçinin Adı"
                      : "Assigned Guide Name"}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Leyla Aliyeva (English Guide)"
                    value={editGuideName}
                    onChange={(e) => setEditGuideName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    {language === "AZ" ? "Bələdçi Əlaqə / WhatsApp" : "Guide Contact / WhatsApp"}
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. +994 55 987 6543"
                    value={editGuidePhone}
                    onChange={(e) => setEditGuidePhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    {language === "AZ"
                      ? "Əməliyyat Qeydləri / Hoteldən Götürmə"
                      : "Operational Notes / Hotel Pickup"}
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Pickup from Four Seasons at 09:30 AM. Mercedes Sprinter arranged."
                    value={editTourResNotes}
                    onChange={(e) => setEditTourResNotes(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={tourResUpdateLoading}
                    className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-cobalt hover:bg-cobalt-hover shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {tourResUpdateLoading
                      ? language === "AZ"
                        ? "Yadda saxlanılır..."
                        : "Saving..."
                      : language === "AZ"
                      ? "Rezervasiya və Bələdçini Saxla"
                      : "Save Reservation & Guide"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
  );
};
