/**
 * Telegram Notification Dispatcher for Operations Team
 *
 * Sends instant alerts when a traveler submits an e-Visa application.
 * Requires TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env
 */

export interface VisaTelegramAlertPayload {
  applicationNumber: string;
  visaType: "standard" | "urgent";
  applicantName: string;
  nationality: string;
  passportNumber: string;
  arrivalDate: string;
  totalAmount: number | string;
  email: string;
  phoneNumber: string;
}

export async function sendTelegramVisaAlert(payload: VisaTelegramAlertPayload): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.info(
      `[Telegram Alert] (Bot token/Chat ID not configured in .env): New ${payload.visaType.toUpperCase()} visa for ${payload.applicantName} (${payload.applicationNumber})`
    );
    return false;
  }

  const isUrgent = payload.visaType === "urgent";
  const header = isUrgent
    ? "🚨⚡ <b>[URGENT 3-HOUR] NEW AZERBAIJAN E-VISA</b>"
    : "📋 <b>[STANDARD 3-DAY] NEW AZERBAIJAN E-VISA</b>";

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const text = `
${header}

🆔 <b>Reference:</b> <code>${payload.applicationNumber}</code>
👤 <b>Applicant:</b> ${escapeHtml(payload.applicantName)}
🌍 <b>Nationality:</b> ${escapeHtml(payload.nationality)}
🛂 <b>Passport No:</b> <code>${escapeHtml(payload.passportNumber)}</code>
📅 <b>Arrival Date:</b> ${payload.arrivalDate}
💰 <b>Total Paid:</b> $${Number(payload.totalAmount).toFixed(2)}
📧 <b>Email:</b> ${escapeHtml(payload.email)}
📱 <b>Phone:</b> ${escapeHtml(payload.phoneNumber)}

👉 <a href="${appUrl}/admin">Open Admin Portal to Process</a>
`;

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const errData = await res.json();
      console.error("[Telegram Alert error]:", errData);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Telegram Alert dispatch failed]:", error);
    return false;
  }
}

/**
 * Send generic critical system or security alerts to Telegram
 */
export async function sendTelegramAlert(message: string): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return false;
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
    return res.ok;
  } catch (err) {
    console.error("[sendTelegramAlert error]:", err);
    return false;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function notifyTelegram(message: string): Promise<boolean> {
  return sendTelegramAlert(message);
}

// ─── Transfer Alert ──────────────────────────────────────────────────────────

export interface TransferTelegramAlertPayload {
  bookingNumber: string;
  direction: "arrival" | "departure" | "round_trip";
  airport: string;
  pickupZone: string;
  dropoffAddress: string;
  vehicleClass: string;
  flightNumber: string;
  flightDate: string;
  flightTime: string;
  returnFlightNumber?: string | null | undefined;
  returnDate?: string | null | undefined;
  passengerName: string;
  passengerCount: number;
  phoneNumber: string;
  email: string;
  totalAmount: number | string;
  depositAmount?: number | string | null | undefined;
  remainingAmount?: number | string | null | undefined;
  paymentMethod: "online" | "on_arrival" | "partial_deposit";
  paymentStatus?: string | null | undefined;
  femaleDriver?: boolean;
  additionalGuide?: boolean;
}

/**
 * Sends a transfer booking alert to the dedicated transfer ops Telegram channel.
 * Uses TELEGRAM_TRANSFER_CHAT_ID; falls back to TELEGRAM_CHAT_ID if not set.
 */
export async function sendTelegramTransferAlert(
  payload: TransferTelegramAlertPayload
): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_TRANSFER_CHAT_ID || process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.info(
      `[Telegram Transfer Alert] (not configured): New transfer ${payload.bookingNumber} for ${payload.passengerName}`
    );
    return false;
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const directionLabel =
    payload.direction === "arrival" ? "🛬 Arrival (Airport \u2192 Hotel)" :
    payload.direction === "departure" ? "🛫 Departure (Hotel \u2192 Airport)" :
    "🔄 Round Trip (Both ways)";

  const vehicleLabel =
    payload.vehicleClass === "sedan" ? "🚗 Sedan" :
    payload.vehicleClass === "suv" ? "🚙 SUV" :
    payload.vehicleClass === "minivan" ? "🚐 Minivan" :
    payload.vehicleClass === "business" ? "🚙 Business Sedan" :
    payload.vehicleClass === "executive" ? "🚌 Executive Minibus" :
    "🚗 Sedan";

  let paymentLabel = "💵 Pay on Arrival";
  if (payload.paymentMethod === "online" || payload.paymentStatus === "paid") {
    paymentLabel = "✅ Paid Online (100%)";
  } else if (payload.paymentMethod === "partial_deposit" || payload.paymentStatus === "deposit_paid") {
    const dep = Number(payload.depositAmount || 0).toFixed(2);
    const rem = Number(payload.remainingAmount || 0).toFixed(2);
    paymentLabel = `💳 Deposit Paid: $${dep} · 💵 Collect on Delivery: $${rem}`;
  }

  const returnSection =
    payload.direction === "round_trip" && payload.returnFlightNumber
      ? `\n↩️ <b>Return Flight:</b> ${payload.returnFlightNumber} on ${payload.returnDate}`
      : "";

  const depositDetails =
    payload.paymentMethod === "partial_deposit" || payload.paymentStatus === "deposit_paid"
      ? `\n💳 <b>Down Payment Received:</b> $${Number(payload.depositAmount || 0).toFixed(2)}\n💵 <b>Cash to Collect from Passenger:</b> $${Number(payload.remainingAmount || 0).toFixed(2)}`
      : "";

  const prefsSection = [
    payload.femaleDriver ? "👩‍🦰 <b>Driver:</b> Female Chauffeur (Priority Request · Subject to Availability)" : null,
    payload.additionalGuide ? "🧭 <b>Service Option:</b> Driver + Licensed Guide (Subject to Confirmation)" : null,
  ]
    .filter(Boolean)
    .join("\n");

  const text = `
🚖 <b>NEW AIRPORT TRANSFER BOOKING</b>

🆔 <b>Booking Ref:</b> <code>${payload.bookingNumber}</code>
${directionLabel}
🛩️ <b>Airport:</b> ${payload.airport}
✈️ <b>Flight:</b> ${payload.flightNumber} — ${payload.flightDate} at ${payload.flightTime}${returnSection}
📍 <b>Zone:</b> ${payload.pickupZone}
🏨 <b>Address:</b> ${payload.dropoffAddress}

${vehicleLabel}
👥 <b>Passengers:</b> ${payload.passengerCount}
👤 <b>Name:</b> ${payload.passengerName}
📱 <b>Phone:</b> ${payload.phoneNumber}
📧 <b>Email:</b> ${payload.email}
${prefsSection ? `\n${prefsSection}` : ""}

💰 <b>Total:</b> $${Number(payload.totalAmount).toFixed(2)} — ${paymentLabel}${depositDetails}

👉 <a href="${appUrl}/admin">Open Admin Portal → Transfers</a>
`;

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const errData = await res.json();
      console.error("[Telegram Transfer Alert error]:", errData);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[Telegram Transfer Alert dispatch failed]:", error);
    return false;
  }
}

// ─── Tour Reservation Alert ──────────────────────────────────────────────────

export interface TourTelegramAlertPayload {
  reservationNumber: string;
  tourTitle: string;
  tourDate: string;
  guests: number;
  travelerName: string;
  phoneNumber: string;
  email?: string | null | undefined;
  totalPrice: number | string;
  depositAmount?: number | string | null | undefined;
  remainingAmount?: number | string | null | undefined;
  paymentMethod: "online" | "on_arrival" | "partial_deposit";
  paymentStatus?: string | null | undefined;
  isGuaranteed?: boolean | undefined;
}

/**
 * Sends a tour reservation alert to the operations Telegram channel.
 */
export async function sendTelegramTourAlert(
  payload: TourTelegramAlertPayload
): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.info(
      `[Telegram Tour Alert] (not configured): New tour ${payload.reservationNumber} for ${payload.travelerName}`
    );
    return false;
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  let paymentLabel = "💵 Pay on Tour Day (100%)";
  if (payload.paymentMethod === "online" || payload.paymentStatus === "paid") {
    paymentLabel = "✅ Paid Online (100%)";
  } else if (payload.paymentMethod === "partial_deposit" || payload.paymentStatus === "deposit_paid") {
    const dep = Number(payload.depositAmount || 0).toFixed(2);
    const rem = Number(payload.remainingAmount || 0).toFixed(2);
    paymentLabel = `💳 Deposit Paid: $${dep} · 💵 Collect on Tour Day: $${rem}`;
  }

  const depositDetails =
    payload.paymentMethod === "partial_deposit" || payload.paymentStatus === "deposit_paid"
      ? `\n💳 <b>Down Payment Received:</b> $${Number(payload.depositAmount || 0).toFixed(2)}\n💵 <b>Cash to Collect from Traveler:</b> $${Number(payload.remainingAmount || 0).toFixed(2)}`
      : "";

  const guaranteedBadge = payload.isGuaranteed
    ? `\n🛡️ <b>Departure Guarantee:</b> 🟢 100% GUARANTEED TO RUN`
    : "";

  const text = `
🏛️ <b>NEW TOUR RESERVATION</b>

🆔 <b>Reservation Ref:</b> <code>${payload.reservationNumber}</code>
🏷️ <b>Tour:</b> ${escapeHtml(payload.tourTitle)}
📅 <b>Date:</b> ${payload.tourDate}${guaranteedBadge}
👥 <b>Guests:</b> ${payload.guests}

👤 <b>Lead Traveler:</b> ${escapeHtml(payload.travelerName)}
📱 <b>Phone:</b> ${escapeHtml(payload.phoneNumber)}
${payload.email ? `📧 <b>Email:</b> ${escapeHtml(payload.email)}` : ""}

💰 <b>Total Price:</b> $${Number(payload.totalPrice).toFixed(2)} — ${paymentLabel}${depositDetails}

👉 <a href="${appUrl}/admin">Open Admin Portal → Bookings</a>
`;

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const errData = await res.json();
      console.error("[Telegram Tour Alert error]:", errData);
      return false;
    }
    return true;
  } catch (error) {
    console.error("[Telegram Tour Alert dispatch failed]:", error);
    return false;
  }
}

// ─── Tour Waitlist Alert ─────────────────────────────────────────────────────

export interface WaitlistTelegramAlertPayload {
  tourTitle: string;
  desiredDate: string;
  guests: number;
  travelerName: string;
  email: string;
  phoneNumber: string;
  notes?: string | null;
}

export async function sendTelegramWaitlistAlert(
  payload: WaitlistTelegramAlertPayload
): Promise<boolean> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.info(
      `[Telegram Waitlist Alert] (not configured): Waitlist for ${payload.tourTitle} by ${payload.travelerName}`
    );
    return false;
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const text = `
🔔⚡ <b>NEW TOUR WAITLIST SIGNUP</b>

🏷️ <b>Tour:</b> ${escapeHtml(payload.tourTitle)}
📅 <b>Desired Date:</b> ${payload.desiredDate}
👥 <b>Guests:</b> ${payload.guests}

👤 <b>Traveler:</b> ${escapeHtml(payload.travelerName)}
📱 <b>Phone:</b> ${escapeHtml(payload.phoneNumber)}
📧 <b>Email:</b> ${escapeHtml(payload.email)}
${payload.notes ? `📝 <b>Notes:</b> ${escapeHtml(payload.notes)}` : ""}

👉 <a href="${appUrl}/admin">Open Admin Portal to Manage Capacity</a>
`;

  try {
    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(5000),
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    return res.ok;
  } catch (error) {
    console.error("[Telegram Waitlist Alert error]:", error);
    return false;
  }
}

