/**
 * Launch configuration — the ONLY place where the launch date lives.
 * Launch date: ۲۴ آذر ۱۴۰۵، ساعت ۱۸:۰۰ = 15 December 2026, 18:00 Asia/Tehran.
 * Iran has been UTC+03:30 (no DST) since 1401 / 2022.
 */
export const LAUNCH_DATE = new Date("2026-12-15T18:00:00+03:30");

export const LAUNCH_DATE_FA = "۲۴ آذر ۱۴۰۵، ساعت ۱۸:۰۰";
export const LAUNCH_DATE_GREG = "۱۵ دسامبر ۲۰۲۶، ساعت ۱۸:۰۰";

/** Main-platform destinations shown after the launch countdown completes. */
export const PLATFORM_LINKS = {
  customer: "https://my.nazarabadshop.ir",
  seller: "https://sel.nazarabadshop.ir",
} as const;

/** Set this after the signed Android APK is uploaded to a public HTTPS URL. */
export const ANDROID_APP_DOWNLOAD_URL: string | null = null;

/** `live` can open the platforms early; otherwise the countdown does it. */
export const PLATFORM_STATUS: "pre-launch" | "live" = "pre-launch";
