"use client";

import React from "react";
import { X } from "lucide-react";
import { DestinationItem, AdminLanguage } from "../types";
import { CustomSelect } from "@/components/CustomSelect";

interface NewTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: AdminLanguage;
  adminT: any;
  destinationsList: DestinationItem[];
  newTourTitle: string;
  setNewTourTitle: (val: string) => void;
  newTourDestId: string;
  setNewTourDestId: (val: string) => void;
  newTourOverview: string;
  setNewTourOverview: (val: string) => void;
  newTourBasePrice: string;
  setNewTourBasePrice: (val: string) => void;
  newTourPromoPrice: string;
  setNewTourPromoPrice: (val: string) => void;
  newTourDays: string;
  setNewTourDays: (val: string) => void;
  newTourImage: string;
  setNewTourImage: (val: string) => void;
  createLoading: boolean;
  handleCreateTour: (e: React.FormEvent) => void;
}

export const NewTourModal: React.FC<NewTourModalProps> = ({
  isOpen,
  onClose,
  language,
  destinationsList,
  newTourTitle,
  setNewTourTitle,
  newTourDestId,
  setNewTourDestId,
  newTourOverview,
  setNewTourOverview,
  newTourBasePrice,
  setNewTourBasePrice,
  newTourPromoPrice,
  setNewTourPromoPrice,
  newTourDays,
  setNewTourDays,
  newTourImage,
  setNewTourImage,
  createLoading,
  handleCreateTour,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-950/50 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
    >
      <div className="relative w-full max-w-[540px] max-h-[90vh] overflow-y-auto modal-scrollbar rounded-3xl p-6 sm:p-8 bg-white border border-sky-100 shadow-search-bar">
        <button
          onClick={() => onClose()}
          className="absolute top-6 right-6 flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:text-ink-heading hover:bg-wash-input transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-block rounded-full bg-wash-sky text-cobalt px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5">
          {language === "AZ" ? "Tur Kataloqu" : "Tour Catalog"}
        </span>
        <h3 className="text-2xl font-bold text-ink-heading mb-1">
          {language === "AZ" ? "Yeni Tur Paketi Əlavə Et" : "Add New Tour Package"}
        </h3>
        <p className="text-xs text-ink-muted mb-6">
          {language === "AZ"
            ? "Yeni səyahət təcrübəsini birbaşa canlı sayt kataloqunda dərc edin"
            : "Publish a new travel experience directly to the live website catalog"}
        </p>

        <form onSubmit={handleCreateTour} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-ink-heading block mb-1.5">
              {language === "AZ" ? "Turun Adı" : "Tour Title"}
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Khinalug High Mountain Expedition"
              value={newTourTitle}
              onChange={(e) => setNewTourTitle(e.target.value)}
              className="w-full rounded-xl border border-sky-100 bg-wash-input px-3.5 py-2.5 text-ink-heading placeholder:text-ink-muted outline-none focus:border-cobalt focus:bg-white transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="font-semibold text-ink-heading block mb-1.5">
                {language === "AZ" ? "İstiqamət" : "Destination"}
              </label>
              <CustomSelect
                value={newTourDestId}
                onChange={(val) => setNewTourDestId(String(val))}
                searchable={destinationsList.length > 5}
                triggerClassName="min-h-[40px] py-2 text-xs rounded-xl border-sky-100 bg-wash-input"
                options={destinationsList.map((d) => ({
                  value: d.id,
                  label: `${d.name}, ${d.country}`,
                }))}
              />
            </div>

            <div>
              <label className="font-semibold text-ink-heading block mb-1.5">
                {language === "AZ" ? "Müddət (Gün)" : "Duration (Days)"}
              </label>
              <input
                type="number"
                min="1"
                required
                value={newTourDays}
                onChange={(e) => setNewTourDays(e.target.value)}
                className="w-full rounded-xl border border-sky-100 bg-wash-input px-3.5 py-2.5 text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="font-semibold text-ink-heading block mb-1.5">
                {language === "AZ" ? "Baza Qiyməti ($)" : "Base Price ($)"}
              </label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="99.00"
                value={newTourBasePrice}
                onChange={(e) => setNewTourBasePrice(e.target.value)}
                className="w-full rounded-xl border border-sky-100 bg-wash-input px-3.5 py-2.5 text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label className="font-semibold text-ink-heading block mb-1.5">
                {language === "AZ"
                  ? "Endirimli Qiymət ($, könüllü)"
                  : "Promo Price ($, optional)"}
              </label>
              <input
                type="number"
                step="0.01"
                placeholder="79.00"
                value={newTourPromoPrice}
                onChange={(e) => setNewTourPromoPrice(e.target.value)}
                className="w-full rounded-xl border border-sky-100 bg-wash-input px-3.5 py-2.5 text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-ink-heading block mb-1.5">
              {language === "AZ"
                ? "Örtük Şəkli URL (könüllü)"
                : "Cover Image URL (optional)"}
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={newTourImage}
              onChange={(e) => setNewTourImage(e.target.value)}
              className="w-full rounded-xl border border-sky-100 bg-wash-input px-3.5 py-2.5 text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label className="font-semibold text-ink-heading block mb-1.5">
              {language === "AZ" ? "Ümumi Təsvir" : "Overview Description"}
            </label>
            <textarea
              required
              rows={3}
              placeholder={
                language === "AZ"
                  ? "Əsas məqamları və marşrutu təsvir edin..."
                  : "Describe the highlights and itinerary..."
              }
              value={newTourOverview}
              onChange={(e) => setNewTourOverview(e.target.value)}
              className="w-full rounded-xl border border-sky-100 bg-wash-input px-3.5 py-2.5 text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={createLoading}
            className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-cobalt hover:bg-cobalt-hover shadow-xs transition-colors mt-2 cursor-pointer disabled:opacity-50"
          >
            {createLoading
              ? language === "AZ"
                ? "Tur Yaradılır..."
                : "Creating Tour..."
              : language === "AZ"
              ? "Tur Təcrübəsini Dərc Et"
              : "Publish Tour Experience"}
          </button>
        </form>
      </div>
    </div>
  );
};
