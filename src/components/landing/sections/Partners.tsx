import { ArrowLeft, CircleCheck } from "lucide-react";
import { Reveal } from "@/components/landing/ui/Reveal";
import { SmartImage } from "@/components/landing/ui/SmartImage";
import { PARTNERS, SELLER, COURIER } from "@/data/content";
import { PLATFORM_LINKS } from "@/lib/launch";
import { trackEvent } from "@/lib/analytics";
import { useWaitlistRole } from "@/store/waitlist-role";
import { EASE } from "@/lib/motion";
import ownerImage from "@/assets/landing/char-owner.webp";
import courierImage from "@/assets/landing/char-courier.webp";

interface PartnerCardProps {
  id: string;
  eyebrow: string;
  title: string;
  desc: string;
  points: string[];
  cta: string;
  image: string;
  imageAlt: string;
  tone: "light" | "blue";
  mirrored?: boolean;
  ctaHref?: string;
  onCta?: () => void;
}

/**
 * One partnership card: one headline, one description, three benefits,
 * one illustration, one CTA. Desktop: split composition; mobile: clean
 * vertical stack. `mirrored` flips the image side for visual rhythm.
 */
function PartnerCard({
  id,
  eyebrow,
  title,
  desc,
  points,
  cta,
  image,
  imageAlt,
  tone,
  mirrored = false,
  ctaHref,
  onCta,
}: PartnerCardProps) {
  return (
    <Reveal className="partner-card-wrap">
      <article className={`partner-card partner-card--${tone}${mirrored ? " partner-card--mirror" : ""}`}>
        <div className="partner-card__body">
          <span className="partner-card__eyebrow">{eyebrow}</span>
          <h3 className="partner-card__title" id={id}>
            {title}
          </h3>
          <p className="partner-card__desc">{desc}</p>
          <ul className="partner-card__points">
            {points.map((point) => (
              <li key={point} className="partner-card__point">
                <CircleCheck aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          {ctaHref ? (
            <a className="btn btn--primary btn--lg partner-card__cta" href={ctaHref} onClick={onCta}>
              {cta}
              <ArrowLeft aria-hidden="true" />
            </a>
          ) : (
            <button type="button" className="btn btn--primary btn--lg partner-card__cta" onClick={onCta}>
              {cta}
              <ArrowLeft aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="partner-card__figure">
          <SmartImage
            src={image}
            width={760}
            height={1013}
            alt={imageAlt}
            loading="lazy"
            sizes="(max-width: 900px) 52vw, 210px"
          />
        </div>
      </article>
    </Reveal>
  );
}

/** Section 06 — Store & courier partnerships: two compact, independent cards. */
export function Partners({ platformIsLive }: { platformIsLive: boolean }) {
  const presetRole = useWaitlistRole((s) => s.presetRole);

  return (
    <section id="partners" className="section partners" aria-label="همکاری با ما">
      <div className="container">
        <Reveal className="partners__head">
          <h2 className="partners__title">{PARTNERS.title}</h2>
          <p className="partners__desc">{PARTNERS.desc}</p>
        </Reveal>

        <div className="partners__grid">
          <PartnerCard
            id="partner-seller-title"
            eyebrow={SELLER.eyebrow}
            title={SELLER.title}
            desc={SELLER.desc}
            points={SELLER.points}
            cta={platformIsLive ? "ورود به پنل فروشندگان" : SELLER.cta}
            ctaHref={platformIsLive ? PLATFORM_LINKS.seller : undefined}
            image={ownerImage}
            imageAlt="فروشنده‌ی نظرآباد شاپ در فروشگاهش، با گوشی در دست"
            tone="light"
            onCta={() => {
              trackEvent("store_partner_cta_click", {
                destination: platformIsLive ? "seller-platform" : "waitlist",
              });
              if (!platformIsLive) presetRole("owner");
            }}
          />
          <PartnerCard
            id="partner-courier-title"
            eyebrow={COURIER.eyebrow}
            title={COURIER.title}
            desc={COURIER.desc}
            points={COURIER.points}
            cta={COURIER.cta}
            image={courierImage}
            imageAlt="پیک موتوری نظرآباد شاپ در حال حرکت با موتور و جعبه‌ی تحویل"
            tone="blue"
            mirrored
            onCta={() => {
              trackEvent("courier_partner_cta_click");
              presetRole("courier");
            }}
          />
        </div>
      </div>
    </section>
  );
}
