import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarClock, Sparkles } from "lucide-react";
import type { CountdownParts } from "@/hooks/use-countdown";
import { toFaDigits } from "@/lib/phone";
import { HERO } from "@/data/content";
import { LAUNCH_DATE_FA } from "@/lib/launch";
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

/** Pre-launch countdown; the platform handoff replaces the waitlist after launch. */
export function Countdown({
  countdown,
  platformIsLive,
}: {
  countdown: CountdownParts;
  platformIsLive: boolean;
}) {
  const { days, hours, minutes, seconds } = countdown;
  const reduce = useReducedMotion();

  if (platformIsLive) return null;

  return (
    <motion.div
      className="cd-panel"
      initial={{ opacity: 0, y: reduce ? 0 : 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.75, duration: 0.7, ease: EASE }}
      aria-label="شمارش معکوس تا افتتاحیه نظرآباد شاپ"
    >
      <div className="cd-panel__head">
        <span className="cd-panel__icon" aria-hidden="true">
          <CalendarClock />
        </span>
        <span className="cd-panel__label">{HERO.countLabel}</span>
      </div>

      <div className="cd-grid">
        <Digit value={days} label="روز" />
        <Digit value={hours} label="ساعت" />
        <Digit value={minutes} label="دقیقه" />
        <Digit value={seconds} label="ثانیه" />
      </div>

      <div className="cd-panel__date">
        <Sparkles aria-hidden="true" />
        شروع رسمی: {LAUNCH_DATE_FA}
      </div>
    </motion.div>
  );
}
