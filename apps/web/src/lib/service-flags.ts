/**
 * Centralized public service availability flags.
 * Currently enabled services for production: Airport Transfer & Tourist eSIM
 * (core Tours & Destinations remain active).
 *
 * Re-enable any service by setting its NEXT_PUBLIC_ENABLE_* env var to "true"
 * or flipping its default below.
 */
export const SERVICE_FLAGS = {
  transfer: process.env.NEXT_PUBLIC_ENABLE_TRANSFER !== "false",
  esim: process.env.NEXT_PUBLIC_ENABLE_ESIM !== "false",
  visa: process.env.NEXT_PUBLIC_ENABLE_VISA === "true",
  customItinerary: process.env.NEXT_PUBLIC_ENABLE_CUSTOM_ITINERARY === "true",
  medical: process.env.NEXT_PUBLIC_ENABLE_MEDICAL === "true",
  mice: process.env.NEXT_PUBLIC_ENABLE_MICE === "true",
} as const;

const DISABLED_PAGE_PREFIXES: Array<{ enabled: boolean; prefix: string }> = [
  { enabled: SERVICE_FLAGS.visa, prefix: "/visa" },
  { enabled: SERVICE_FLAGS.customItinerary, prefix: "/custom-itinerary" },
  { enabled: SERVICE_FLAGS.medical, prefix: "/medical" },
  { enabled: SERVICE_FLAGS.mice, prefix: "/mice" },
];

const DISABLED_API_PREFIXES: Array<{ enabled: boolean; prefix: string }> = [
  { enabled: SERVICE_FLAGS.visa, prefix: "/api/visa" },
  { enabled: SERVICE_FLAGS.customItinerary, prefix: "/api/itinerary" },
];

export function isDisabledServicePath(pathname: string): boolean {
  return DISABLED_PAGE_PREFIXES.some(
    ({ enabled, prefix }) =>
      !enabled && (pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
}

export function isDisabledServiceApi(pathname: string): boolean {
  return DISABLED_API_PREFIXES.some(
    ({ enabled, prefix }) =>
      !enabled && (pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
}
