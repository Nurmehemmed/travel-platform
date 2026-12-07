"use client";

import { useState } from "react";
import { X, Check, ShieldCheck, CheckCircle2, CreditCard, Banknote } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency-context";
import { useSettings } from "@/lib/settings-context";
import { calculatePaymentBreakdown } from "@/lib/transfers/policy";
import { getLocalizedTour } from "@/lib/tours-i18n";
import { CustomSelect } from "@/components/CustomSelect";
import { TourDeparturesPicker } from "@/components/TourDeparturesPicker";

interface TourReservationModalProps {
  tour: { id: string; title: string; price: number } | null;
  onClose: () => void;
  initialDate?: string;
  initialSlotId?: string | null;
  isGuaranteed?: boolean;
}

export function TourReservationModal({
  tour,
  onClose,
  initialDate,
  initialSlotId,
  isGuaranteed,
}: TourReservationModalProps) {
  const { t, language, showToast } = useLanguage();
  const { formatPrice, formatPriceWithSubtext } = useCurrency();
  const { settings } = useSettings();

  const [bookingDate, setBookingDate] = useState(initialDate || "");
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(initialSlotId || null);
  const [isSlotGuaranteed, setIsSlotGuaranteed] = useState<boolean>(Boolean(isGuaranteed));
  const [bookingGuests, setBookingGuests] = useState(2);
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [confirmedResNumber, setConfirmedResNumber] = useState<string | null>(null);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"on_arrival" | "online">("online");

  if (!tour) return null;

  const depositPercent = settings?.pricing?.tourDepositPercent ?? 20;
  const breakdown = calculatePaymentBreakdown(tour.price, depositPercent);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingName.trim() || !bookingPhone.trim()) {
      showToast(t.bookingModal.fillAllFields, "warning");
      return;
    }
    setBookingSubmitting(true);
    try {
      const res = await fetch("/api/tours/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId: tour.id,
          tourTitle: tour.title,
          tourDate: bookingDate,
          slotId: selectedSlotId || initialSlotId || undefined,
          guests: bookingGuests,
          travelerName: bookingName,
          phoneNumber: bookingPhone,
          email: bookingEmail.trim() || undefined,
          price: tour.price,
          paymentMethod,
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (paymentMethod === "online" && data.paymentUrl) {
          showToast("Redirecting to secure card checkout…", "info");
          window.location.href = data.paymentUrl;
          return;
        }
        setConfirmedResNumber(data.reservationNumber);
        setBookingSuccess(true);
        showToast(t.bookingModal.reservationSuccess, "success");
      } else {
        showToast(data.error || "Failed to submit reservation", "error");
      }
    } catch {
      showToast(t.bookingModal.networkError, "error");
    } finally {
      setBookingSubmitting(false);
    }
  };

  const handleDone = () => {
    onClose();
    setBookingSuccess(false);
    setConfirmedResNumber(null);
    setBookingDate("");
    setBookingName("");
    setBookingPhone("");
    setBookingEmail("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl shadow-card-hover bg-white border border-slate-200 overflow-hidden">
        {bookingSuccess ? (
          <div className="text-center p-6 sm:p-8 relative">
            <button
              onClick={onClose}
              className="absolute top-5 end-5 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mb-2">{t.bookingModal.confirmedTitle}</h3>
            {confirmedResNumber && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-bold mb-3">
                <span>{t.bookingModal.referenceLabel}</span>
                <span>{confirmedResNumber}</span>
              </div>
            )}
            <p className="text-xs text-slate-600 mb-6 leading-relaxed">
              {t.bookingModal.thankYouPart1} <strong>{bookingName}</strong>. {t.bookingModal.thankYouPart2} <strong>{tour.title}</strong> ({bookingDate}). {t.bookingModal.thankYouPart3}
            </p>
            <button
              type="button"
              onClick={handleDone}
              className="rounded-xl px-6 py-2.5 text-xs font-bold text-white bg-brand-800 hover:bg-brand-700 transition-colors cursor-pointer"
            >
              {t.bookingModal.doneBtn}
            </button>
          </div>
        ) : (
          <>
            {/* Fixed Header */}
            <div className="shrink-0 p-5 sm:p-6 pb-3 border-b border-slate-100 bg-white relative">
              <button
                onClick={onClose}
                className="absolute top-5 end-5 z-20 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 mb-2 flex-wrap pr-8">
                <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900">
                  {t.bookingModal.badge}
                </span>
                {(isGuaranteed || isSlotGuaranteed || Boolean(selectedSlotId)) && (
                  <span className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 flex items-center gap-1 border border-emerald-300/60">
                    <ShieldCheck className="h-3 w-3" /> 100% Guaranteed Departure
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 pr-8">
                {getLocalizedTour(tour, language).title}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t.bookingModal.subtitle}
              </p>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 pt-3 space-y-3.5 modal-scrollbar">
              {/* Zero-Risk Reassurance Banner */}
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200/80 p-3 flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-950">
                  <span className="font-extrabold block text-emerald-900">
                    {paymentMethod === "online"
                      ? `Lock In Your Spot with ${depositPercent}% Down Payment`
                      : "Zero Prepayment Required"}
                  </span>
                  <p className="text-[11px] text-emerald-800 leading-tight mt-0.5">
                    {paymentMethod === "online"
                      ? `Pay just ${formatPrice(breakdown.depositAmount)} now to secure your guide. Pay remaining ${formatPrice(breakdown.remainingAmount)} on tour day.`
                      : `Hold your date with zero deposit. Pay ${formatPrice(tour.price)} in cash or card to your guide upon pickup.`}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="pt-1">
                <TourDeparturesPicker
                  tourId={tour.id}
                  tourTitle={tour.title}
                  selectedDate={bookingDate}
                  onSelectDate={(date: string, slotId?: string | null) => {
                    setBookingDate(date);
                    setSelectedSlotId(slotId || null);
                    if (slotId) {
                      setIsSlotGuaranteed(true);
                    }
                  }}
                  guestCount={bookingGuests}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.bookingModal.guestsLabel}
                </label>
                <CustomSelect
                  value={bookingGuests}
                  onChange={(val) => setBookingGuests(Number(val))}
                  options={[1, 2, 3, 4, 5, 6, 7, 8, t.bookingModal.customGroup].map((n) => ({
                    value: typeof n === "number" ? n : 9,
                    label: typeof n === "number" ? `${n} ${n === 1 ? t.bookingModal.guest : t.bookingModal.guests}` : String(n),
                  }))}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  {t.bookingModal.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  placeholder={t.bookingModal.namePlaceholder}
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    {t.bookingModal.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={t.bookingModal.phonePlaceholder}
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email {paymentMethod === "online" ? "*" : "(Receipt)"}
                  </label>
                  <input
                    type="email"
                    required={paymentMethod === "online"}
                    placeholder="you@example.com"
                    value={bookingEmail}
                    onChange={(e) => setBookingEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Payment Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div
                    onClick={() => setPaymentMethod("online")}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      paymentMethod === "online"
                        ? "bg-sky-50/80 border-sky-500 ring-1 ring-sky-400/40"
                        : "bg-slate-50 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5"><CreditCard className="h-3.5 w-3.5 text-sky-600" />Down Payment ({depositPercent}%)</span>
                      <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-sky-500 text-white">
                        Recommended
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      {formatPrice(breakdown.depositAmount)} now · {formatPrice(breakdown.remainingAmount)} on tour day
                    </p>
                  </div>

                  <div
                    onClick={() => setPaymentMethod("on_arrival")}
                    className={`p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                      paymentMethod === "on_arrival"
                        ? "bg-amber-50/80 border-amber-500 ring-1 ring-amber-400/40"
                        : "bg-slate-50 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5"><Banknote className="h-3.5 w-3.5 text-amber-600" />Pay on Tour Day</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Zero deposit now · {formatPrice(tour.price)} in cash/card to your guide.
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust Checklist */}
              <div className="space-y-1 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Instant WhatsApp & Email voucher with guide details</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Hotel lobby pickup & drop-off included</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
                <div className="flex justify-between font-medium">
                  <span>{t.bookingModal.ratePerGroup}</span>
                  <span className="font-bold text-slate-900">{formatPrice(tour.price)}</span>
                </div>
                {paymentMethod === "online" ? (
                  <>
                    <div className="flex justify-between text-sky-800 font-semibold text-[11px] pt-1 border-t border-slate-200">
                      <span>Due Today ({depositPercent}% Down Payment):</span>
                      <span className="font-extrabold text-sky-700">{formatPrice(breakdown.depositAmount)}</span>
                    </div>
                    <div className="flex justify-between text-slate-500 text-[11px]">
                      <span>Due on Tour Day (Cash or Card):</span>
                      <span className="font-semibold text-slate-700">{formatPrice(breakdown.remainingAmount)}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex justify-between text-amber-800 font-semibold text-[11px] pt-1 border-t border-slate-200">
                    <span>Due on Tour Day (100%):</span>
                    <span className="font-extrabold text-amber-900">{formatPrice(tour.price)}</span>
                  </div>
                )}
                {formatPriceWithSubtext(tour.price).secondary && (
                  <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                    <span>{t.bookingModal.approxLocal}</span>
                    <span>{formatPriceWithSubtext(tour.price).secondary}</span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={bookingSubmitting}
                className="w-full rounded-xl py-3 text-xs font-bold text-white bg-brand-800 hover:bg-brand-700 transition-colors duration-200 cursor-pointer mt-2 disabled:opacity-50"
              >
                {bookingSubmitting
                  ? t.bookingModal.submittingBtn
                  : paymentMethod === "online"
                  ? `Pay Down Payment (${formatPrice(breakdown.depositAmount)}) & Confirm`
                  : "Confirm Reservation (Pay on Tour Day)"}
              </button>
            </form>
          </div>
        </>
        )}
      </div>
    </div>
  );
}

export default TourReservationModal;
