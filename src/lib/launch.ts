/**
 * Launch configuration — the ONLY place where the launch date lives.
 * Launch date: ۲۴ آذر ۱۴۰۵، ساعت ۱۸:۰۰ = 15 December 2026, 18:00 Asia/Tehran.
 * Iran has been UTC+03:30 (no DST) since 1401 / 2022.
 */
export const LAUNCH_DATE = new Date("2026-12-15T18:00:00+03:30");

export const LAUNCH_DATE_FA = "۲۴ آذر ۱۴۰۵، ساعت ۱۸:۰۰";
export const LAUNCH_DATE_GREG = "۱۵ دسامبر ۲۰۲۶، ساعت ۱۸:۰۰";

/**
 * Platform status. `pre-launch` shows the waitlist CTA + real countdown;
 * switch to `live` once ordering is available to show «شروع خرید».
 */
export const PLATFORM_STATUS: "pre-launch" | "live" = "pre-launch";
