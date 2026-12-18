"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  ShieldCheck, CreditCard, Lock, CheckCircle2, AlertCircle,
  Loader2, Smartphone, Sparkles
} from "lucide-react";
import { useLanguage, LanguageCode } from "@/lib/i18n";
import { PAYMENT_SANDBOX_TRANSLATIONS } from "@/lib/i18n/pages/payment-sandbox";
import { CURRENT_BRAND } from "@/lib/brand";

function PayriffSandboxContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { language, isRtl } = useLanguage();
  const tPay = PAYMENT_SANDBOX_TRANSLATIONS[language as LanguageCode] || PAYMENT_SANDBOX_TRANSLATIONS.EN;

  const ref = searchParams.get("ref") || "";
  const orderId = searchParams.get("orderId") || "PR-TEST-001";
  const amount = searchParams.get("amount") || "59.00";
  const currency = searchParams.get("currency") || "USD";

  // Form states with official Payriff sandbox test card prefilled
  const [cardNumber, setCardNumber] = useState("4000 0075 4601 2078");
  const [cardExpiry, setCardExpiry] = useState("04/29");
  const [cardCvv, setCardCvv] = useState("893");
  const [cardHolder, setCardHolder] = useState("TEST TEST");

  // 3D-Secure OTP state
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState("123456");
  const [processing, setProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const serviceTitle = ref.startsWith("ESIM-")
    ? tPay.serviceEsim
    : ref.startsWith("ATR-")
    ? tPay.serviceTransfer
    : ref.startsWith("TR-")
    ? "Tour Experience"
    : ref.startsWith("ITN-")
    ? tPay.serviceItinerary
    : tPay.serviceVisa;

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !cardExpiry || !cardCvv) {
      setErrorMsg(tPay.errorCardDetails);
      return;
    }
    setErrorMsg("");
    setProcessing(true);

    // Simulate 3D Secure 2.0 Challenge
    setTimeout(() => {
      setProcessing(false);
      setShowOtpModal(true);
    }, 700);
  };

  const handleConfirmOtp = async () => {
    if (otpCode !== "123456") {
      setErrorMsg(tPay.errorInvalidOtp);
      return;
    }

    setProcessing(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/payment/payriff-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationNumber: ref,
          orderId,
          simulated: true,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || tPay.errorPaymentFailed);
      }

      setSuccess(true);
      setTimeout(() => {
        if (data.redirectUrl) {
          router.push(data.redirectUrl);
        } else if (ref.startsWith("ESIM-")) {
          router.push(`/esim?payment=success&orderNumber=${encodeURIComponent(ref)}`);
        } else if (ref.startsWith("ATR-")) {
          router.push(`/transfer/book?ref=${encodeURIComponent(ref)}&status=confirmed`);
        } else if (ref.startsWith("TR-")) {
          router.push(`/tours?reservation=${encodeURIComponent(ref)}&paid=true`);
        } else {
          router.push(`/visa/track?ref=${encodeURIComponent(ref)}&paid=true`);
        }
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || tPay.errorPaymentFailed);
      setProcessing(false);
    }
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gradient-to-b from-wash-heroBot via-white to-wash-input text-ink-primary flex flex-col justify-between py-8 px-4 sm:px-6"
    >
      {/* ── Top Bar ── */}
      <div className="max-w-xl mx-auto w-full flex items-center justify-between border-b border-slate-200/70 pb-4 mb-8">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-xl bg-cobalt text-white flex items-center justify-center font-bold text-sm shadow-2xs">
            P
          </div>
          <div>
            <span className="font-bold text-base tracking-tight text-ink-heading">payriff</span>
            <span className="mx-2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase bg-wash-sky text-cobalt">
              {tPay.gatewayTitle}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-ink-muted">
          <Lock className="h-3.5 w-3.5 text-emerald-600" />
          <span>{tPay.tlsEncrypted}</span>
        </div>
      </div>

      {/* ── Main Card ── */}
      <div className="max-w-xl mx-auto w-full">
        {/* Environment Alert */}
        <div className="mb-6 rounded-2xl bg-wash-sky p-4 text-xs text-ink-heading flex items-start gap-3">
          <Sparkles className="h-4 w-4 text-cobalt shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{tPay.sandboxNoticeTitle}</p>
            <p className="text-ink-muted mt-0.5 leading-relaxed">
              {tPay.sandboxNoticeDesc}
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-6 rounded-2xl bg-coral-soft border border-coral/30 p-4 text-xs text-rose-800 flex items-start gap-3 animate-shake">
            <AlertCircle className="h-4 w-4 text-coral shrink-0 mt-0.5" />
            <div>{errorMsg}</div>
          </div>
        )}

        <div className="rounded-3xl bg-white border border-slate-100 p-6 sm:p-8 shadow-search-bar">
          {/* Order Header */}
          <div className="flex items-start justify-between border-b border-slate-100 pb-5 mb-6">
            <div>
              <p className="text-xs text-ink-muted uppercase font-semibold tracking-wider">{tPay.merchantLabel} • {serviceTitle}</p>
              <p className="font-semibold text-ink-heading text-base mt-0.5">{CURRENT_BRAND.name} Azerbaijan</p>
              <p className="text-xs text-ink-muted mt-0.5">{tPay.orderRefLabel}: <span className="font-mono text-cobalt font-semibold">{ref || "TEST-DIRECT"}</span></p>
            </div>
            <div className="text-end">
              <p className="text-xs text-ink-muted uppercase font-semibold tracking-wider">{tPay.totalAmountLabel}</p>
              <p className="text-2xl font-bold text-ink-heading">${amount} <span className="text-xs text-cobalt font-medium">{currency}</span></p>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handleStartPayment} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                {tPay.cardNumberLabel}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-wash-input px-4 py-3 text-sm font-mono text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors pl-11"
                />
                <CreditCard className="h-5 w-5 text-ink-muted absolute left-3.5 top-3.5" />
                <span className="absolute right-3.5 top-3 text-[10px] font-bold px-2 py-0.5 rounded bg-wash-sky text-cobalt">
                  VISA TEST
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                  {tPay.expiresLabel}
                </label>
                <input
                  type="text"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-wash-input px-4 py-3 text-sm font-mono text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                  {tPay.cvvLabel}
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-wash-input px-4 py-3 text-sm font-mono text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider mb-2">
                {tPay.cardholderNameLabel}
              </label>
              <input
                type="text"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-wash-input px-4 py-3 text-sm text-ink-heading outline-none focus:border-cobalt focus:bg-white transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full rounded-xl py-3.5 mt-4 text-sm font-semibold text-white bg-cobalt-bright hover:bg-cobalt transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {processing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  {tPay.payBtnConnecting}
                </>
              ) : (
                <>
                  {tPay.payBtnText}: ${amount} {currency} &rarr;
                </>
              )}
            </button>
          </form>

          {/* Supported Schemes */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between text-[11px] text-ink-muted">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              {tPay.verifiedBy}
            </span>
            <div className="flex gap-2">
              <span className="px-2 py-0.5 rounded bg-wash-input text-ink-heading font-mono text-[10px]">VISA</span>
              <span className="px-2 py-0.5 rounded bg-wash-input text-ink-heading font-mono text-[10px]">Mastercard</span>
              <span className="px-2 py-0.5 rounded bg-wash-input text-ink-heading font-mono text-[10px]">Apple Pay</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── 3D-Secure OTP Simulation Modal ── */}
      {showOtpModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-md w-full rounded-3xl bg-white border border-slate-100 p-6 sm:p-8 shadow-search-bar">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-cobalt" />
                <span className="font-semibold text-ink-heading text-sm">{tPay.otpTitle}</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-wash-sky text-cobalt font-semibold">
                {tPay.otpSimulatorBadge}
              </span>
            </div>

            <p className="text-xs text-ink-muted mb-4 leading-relaxed">
              {tPay.otpPrompt}
            </p>

            <div className="rounded-2xl p-4 bg-wash-input mb-5">
              <div className="flex justify-between text-xs text-ink-muted mb-1">
                <span>{tPay.otpTransactionLabel}</span>
                <span className="font-semibold text-ink-heading">{serviceTitle} ({ref})</span>
              </div>
              <div className="flex justify-between text-xs text-ink-muted">
                <span>{tPay.otpAmountLabel}</span>
                <span className="font-bold text-cobalt">${amount} {currency}</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-ink-muted uppercase tracking-wider">
                {tPay.otpSmsLabel}
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-full text-center text-2xl font-mono tracking-widest rounded-xl border border-cobalt bg-wash-input px-4 py-3 text-ink-heading outline-none focus:ring-2 focus:ring-cobalt/30 focus:bg-white"
              />
              <p className="text-[11px] text-ink-muted text-center">
                {tPay.otpTestHint} <span className="font-mono text-cobalt font-bold">123456</span>
              </p>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowOtpModal(false)}
                disabled={processing}
                className="rounded-xl px-4 py-3 text-xs font-semibold text-ink-muted hover:bg-wash-input transition-colors cursor-pointer"
              >
                {tPay.btnCancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmOtp}
                disabled={processing || success}
                className="flex-1 rounded-xl py-3 text-xs font-semibold text-white bg-cobalt-bright hover:bg-cobalt transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {tPay.btnAuthorizing}
                  </>
                ) : success ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-200" />
                    {tPay.btnPaidRedirecting}
                  </>
                ) : (
                  <>{tPay.btnAuthorizePayment} &rarr;</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Footer ── */}
      <div className="max-w-xl mx-auto w-full text-center text-[11px] text-ink-muted pt-6">
        <p>{tPay.footerLicense}</p>
      </div>
    </div>
  );
}

export default function PayriffSandboxPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center text-ink-heading text-sm">Loading checkout...</div>}>
      <PayriffSandboxContent />
    </Suspense>
  );
}
