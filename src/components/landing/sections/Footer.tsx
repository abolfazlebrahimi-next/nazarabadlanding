
import type { ReactNode } from "react";
import {
  ChevronLeft,
  Heart,
  Instagram,
  Send,
  Store,
  Bike,
  MapPin,
  Mail,
  Phone,
  ShoppingBasket,
} from "lucide-react";
import { Logo } from "@/components/landing/ui/Logo";
import { BaleIcon, CitySkyline } from "@/components/landing/ui/Decor";
import { NAV_LINKS, FOOTER } from "@/data/content";
import { PLATFORM_LINKS } from "@/lib/launch";
import { useWaitlistRole } from "@/store/waitlist-role";

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "اینستاگرام نظرآباد شاپ",
    href: "https://instagram.com/nazarabadshop_ir",
    icon: <Instagram aria-hidden="true" />,
  },
  {
    label: "تلگرام نظرآباد شاپ",
    href: "https://t.me/nazarabadshop_ir",
    icon: <Send aria-hidden="true" />,
  },
  {
    label: "بله — نظرآباد شاپ",
    href: "https://ble.ir/nazarabadshop_ir",
    icon: <BaleIcon aria-hidden="true" />,
  },
];

function SocialLinks() {
  return (
    <div className="footer__socials">
      {SOCIALS.map(({ label, href, icon }) => (
        <a
          key={label}
          className="footer__social"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

function QuickLinks() {
  return (
    <>
      {NAV_LINKS.map((link) => (
        <a
          key={link.id}
          className="footer__link"
          href={`#${link.id}`}
        >
          <ChevronLeft aria-hidden="true" />
          {link.label}
        </a>
      ))}
    </>
  );
}

function JoinLinks({
  platformIsLive,
}: {
  platformIsLive: boolean;
}) {
  const presetRole = useWaitlistRole((s) => s.presetRole);

  return (
    <>
      {platformIsLive ? (
        <a
          className="footer__link"
          href={PLATFORM_LINKS.seller}
        >
          <Store aria-hidden="true" />
          ورود به پنل فروشندگان
        </a>
      ) : (
        <button
          type="button"
          className="footer__link"
          onClick={() => presetRole("owner")}
        >
          <Store aria-hidden="true" />
          {FOOTER.sellerLink}
        </button>
      )}

      <button
        type="button"
        className="footer__link"
        onClick={() => presetRole("courier")}
      >
        <Bike aria-hidden="true" />
        {FOOTER.courierLink}
      </button>
    </>
  );
}

function ContactLinks({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <>
      <span className="footer__contact-item">
        <MapPin aria-hidden="true" />
        {FOOTER.contactCity}
      </span>

      {FOOTER.phones.map(({ display, tel }) => (
        <a
          key={tel}
          className="footer__contact-item footer__contact-link"
          href={`tel:${tel}`}
          dir="ltr"
        >
          <Phone aria-hidden="true" />
          <span>{display}</span>
        </a>
      ))}

      <a
        className="footer__contact-item footer__contact-link"
        href={`mailto:${FOOTER.contactEmail}`}
      >
        <Mail aria-hidden="true" />
        <span dir="ltr">{FOOTER.contactEmail}</span>
      </a>

      {!compact && (
        <a
          className="footer__contact-item footer__contact-link"
          href="#faq"
        >
          <ShoppingBasket aria-hidden="true" />
          سوالات متداول
        </a>
      )}
    </>
  );
}

/* Official Enamad trust seal */
function EnamadBadge() {
  return (
    <div
      className="footer__enamad"
      style={{
        position: "relative",
        zIndex: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px 0",
      }}
    >
      <a
        referrerPolicy="origin"
        target="_blank"
        rel="noopener noreferrer"
        href="https://trustseal.enamad.ir/?id=9616677&Code=YZNhQxnuF3VmmB79Jpe59wafV9QqpuLF"
        aria-label="استعلام نماد اعتماد الکترونیکی نظرآباد شاپ"
        title="نماد اعتماد الکترونیکی نظرآباد شاپ"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "110px",
          height: "110px",
          padding: "8px",
          boxSizing: "border-box",
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          textDecoration: "none",
        }}
      >
        <img
          referrerPolicy="origin"
          src="https://trustseal.enamad.ir/logo.aspx?id=9616677&Code=YZNhQxnuF3VmmB79Jpe59wafV9QqpuLF"
          alt="نماد اعتماد الکترونیکی نظرآباد شاپ"
          {...{ code: "YZNhQxnuF3VmmB79Jpe59wafV9QqpuLF" }}
          style={{
            cursor: "pointer",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </a>
    </div>
  );
}

/**
 * Section 09 — Footer.
 * Responsive desktop and mobile footer
 * with official Enamad trust seal.
 */
export function Footer({
  platformIsLive,
}: {
  platformIsLive: boolean;
}) {
  return (
    <footer
      className="footer"
      aria-label="پابرگ سایت"
    >
      <svg
        className="curve"
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        style={{
          transform: "scaleY(-1)",
          top: "auto",
          bottom: "100%",
        }}
        aria-hidden="true"
      >
        <path
          d="M0,64 C220,112 470,108 720,84 C970,60 1210,22 1440,54 L1440,110 L0,110 Z"
          fill="#082352"
        />
      </svg>

      <div className="container">

        {/* Desktop footer */}
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo tone="light" />

            <p className="footer__brand-tagline">
              {FOOTER.tagline}
            </p>

            <SocialLinks />

            <p
              className="footer__socials-note"
              dir="ltr"
            >
              {FOOTER.socialHandle}
            </p>
          </div>

          <nav aria-label={FOOTER.quickTitle}>
            <h3 className="footer__col-title">
              {FOOTER.quickTitle}
            </h3>

            <div className="footer__links">
              <QuickLinks />
            </div>
          </nav>

          <nav aria-label={FOOTER.joinTitle}>
            <h3 className="footer__col-title">
              {FOOTER.joinTitle}
            </h3>

            <div className="footer__links">
              <JoinLinks
                platformIsLive={platformIsLive}
              />
            </div>
          </nav>

          <div>
            <h3 className="footer__col-title">
              {FOOTER.contactTitle}
            </h3>

            <div className="footer__links">
              <ContactLinks />
            </div>
          </div>
        </div>

        {/* Mobile footer */}
        <div className="footer__m">
          <div className="footer__m-brand">
            <Logo
              tone="light"
              showTag={false}
            />

            <p className="footer__m-tagline">
              {FOOTER.tagline}
            </p>
          </div>

          <div className="footer__m-socials">
            <SocialLinks />

            <span
              className="footer__m-handle"
              dir="ltr"
            >
              {FOOTER.socialHandle}
            </span>
          </div>

          <div className="footer__m-contact footer__links">
            <ContactLinks compact />
          </div>
        </div>

        {/* City skyline */}
        <CitySkyline className="footer__skyline" />

        {/* Enamad — Desktop & Mobile */}
        <EnamadBadge />

        {/* Copyright */}
        <div className="footer__bottom">
          <span>
            تمامی حقوق برای نظرآباد شاپ محفوظ است
          </span>

          <span className="footer__bottom-heart">
            {FOOTER.madeWith}

            <Heart
              aria-hidden="true"
              fill="currentColor"
            />
          </span>
        </div>
      </div>
    </footer>
  );
}
