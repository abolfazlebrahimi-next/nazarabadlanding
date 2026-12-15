import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarClock, ShoppingBag, Smartphone, Sparkles, Store } from "lucide-react";
import type { CountdownParts } from "@/hooks/use-countdown";
import { toFaDigits } from "@/lib/phone";
import { HERO } from "@/data/content";
import { ANDROID_APP_DOWNLOAD_URL, LAUNCH_DATE_FA, PLATFORM_LINKS } from "@/lib/launch";
import { EASE } from "@/lib/motion";

function Digit({ value, label }: { value: string; label: string }) {
  return (
    <div className="cd-box" role="group" aria-label={`${label}: ${toFaDigits(value)}`}>
      <div className="cd-box__num" dir="ltr" aria-hidden="true">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          >
            {toFaDigits(value)}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="cd-box__label">{label}</div>
    </div>
  );
}

/** Launch countdown and platform handoff — Asia/Tehran, Persian numerals. */
export function Countdown({
  countdown,
  platformIsLive,
}: {
  countdown: CountdownParts;
  platformIsLive: boolean;
}) {
  const { days, hours, minutes, seconds } = countdown;
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="cd-panel"
      initial={{ opacity: 0, y: reduce ? 0 : 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.75, duration: 0.7, ease: EASE }}
      aria-label={platformIsLive ? "ورود به پلتفرم‌های نظرآباد شاپ" : "شمارش معکوس تا افتتاحیه نظرآباد شاپ"}
    >
      <div className="cd-panel__head">
        <span className="cd-panel__icon" aria-hidden="true">
          {platformIsLive ? <ShoppingBag /> : <CalendarClock />}
        </span>
        <span className="cd-panel__label">
          {platformIsLive ? "نظرآباد شاپ در دسترس است" : HERO.countLabel}
        </span>
      </div>

      {platformIsLive ? (
        <motion.div
          className="cd-launched"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
          role="status"
        >
          <span className="cd-launched__icon" aria-hidden="true">
            <Sparkles />
          </span>
          <p className="cd-launched__title">نظرآباد شاپ شروع شد!</p>
          <p className="cd-launched__text">برای خرید یا ورود به پنل فروشندگان، مسیر مناسب را انتخاب کنید.</p>
          <div className="cd-platform-links">
            <a className="btn btn--primary cd-platform-link" href={PLATFORM_LINKS.customer}>
              <ShoppingBag aria-hidden="true" />
              خرید برای مشتریان
            </a>
            <a className="btn btn--ghost cd-platform-link" href={PLATFORM_LINKS.seller}>
              <Store aria-hidden="true" />
              ورود فروشندگان
            </a>
          </div>
          {ANDROID_APP_DOWNLOAD_URL ? (
            <a className="cd-app-link" href={ANDROID_APP_DOWNLOAD_URL}>
              <Smartphone aria-hidden="true" />
              دانلود اپلیکیشن اندروید
            </a>
          ) : (
            <span className="cd-app-pending">
              <Smartphone aria-hidden="true" />
              نسخهٔ اندروید به‌زودی
            </span>
          )}
        </motion.div>
      ) : (
        <div className="cd-grid">
          <Digit value={days} label="روز" />
          <Digit value={hours} label="ساعت" />
          <Digit value={minutes} label="دقیقه" />
          <Digit value={seconds} label="ثانیه" />
        </div>
      )}

      {!platformIsLive && (
        <div className="cd-panel__date">
          <Sparkles aria-hidden="true" />
          شروع رسمی: {LAUNCH_DATE_FA}
        </div>
      )}
    </motion.div>
  );
}
