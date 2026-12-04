import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { FAQ_ITEMS, FOOTER } from "./src/data/content";

const SITE_NAME = "نظرآباد شاپ";
const SITE_DESCRIPTION =
  "با نظرآباد شاپ از سوپرمارکت‌ها و فروشگاه‌های محلی نظرآباد آنلاین خرید کنید. سفارش خود را ثبت کنید و محصولات موردنیازتان را درب منزل تحویل بگیرید.";
const SITE_TITLE = "نظرآباد شاپ | خرید آنلاین از سوپرمارکت‌های نظرآباد";

/**
 * JSON-LD built from real data only: no ratings, reviews, physical address
 * or opening hours are invented. Nazarabad Shop is an online local marketplace,
 * so it is modelled as an Organization/WebSite, not as a single store.
 * FAQPage lists exactly the questions visible on the page.
 */
function buildStructuredData(siteUrl: string) {
  const base = `${siteUrl}/`;
  const orgId = `${base}#organization`;
  const websiteId = `${base}#website`;
  const image = `${siteUrl}/og/og-cover.jpg`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        url: base,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/brand/logo.png`,
          width: 741,
          height: 512,
        },
        image,
        description: SITE_DESCRIPTION,
        email: FOOTER.contactEmail,
        contactPoint: FOOTER.phones.map((phone) => ({
          "@type": "ContactPoint",
          telephone: phone.tel,
          contactType: "customer service",
          areaServed: "IR",
          availableLanguage: "Persian",
        })),
        areaServed: { "@type": "City", name: "نظرآباد" },
        sameAs: [
          "https://instagram.com/nazarabadshop_ir",
          "https://t.me/nazarabadshop_ir",
          "https://ble.ir/nazarabadshop_ir",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: base,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: "fa-IR",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${base}#webpage`,
        url: base,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "fa-IR",
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
      },
      {
        "@type": "FAQPage",
        "@id": `${base}#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

const brandFile = (name: string) => path.resolve(__dirname, "public/brand", name);
const brandHash = (name: string) =>
  createHash("sha256").update(readFileSync(brandFile(name))).digest("hex").slice(0, 8);

/**
 * Files under public/ keep a fixed URL, so after a redeploy a browser or a CDN
 * that cached the previous copy keeps serving it — the logo was the visible
 * case (same /brand/logo.png address, new picture). The UI therefore loads a
 * content-hashed copy of the logo from /assets: its URL changes whenever the
 * file does. The originals stay in public/brand so their stable addresses
 * (structured data, external links) keep working; the favicons get a version
 * query for the same reason.
 */
function brandAssetsPlugin(): Plugin {
  const logoFile = `assets/logo-${brandHash("logo.png")}.png`;
  let isSsr = false;
  return {
    name: "nazarabad-brand-assets",
    configResolved(config) {
      isSsr = Boolean(config.build.ssr);
    },
    buildStart() {
      if (isSsr) return;
      this.emitFile({ type: "asset", fileName: logoFile, source: readFileSync(brandFile("logo.png")) });
    },
    transformIndexHtml(html) {
      return html
        .replace(
          'href="/brand/favicon.png"',
          `href="/brand/favicon.png?v=${brandHash("favicon.png")}"`,
        )
        .replace(
          'href="/brand/apple-touch-icon.png"',
          `href="/brand/apple-touch-icon.png?v=${brandHash("apple-touch-icon.png")}"`,
        );
    },
  };
}

/**
 * Build-time HTML fixes for index.html:
 *  - __SITE_URL__ → canonical/og/twitter absolute URLs (VITE_SITE_URL)
 *  - <!--STRUCTURED_DATA--> → JSON-LD script
 */
function seoPlugin(siteUrl: string): Plugin {
  return {
    name: "nazarabad-seo-html",
    transformIndexHtml(html) {
      const jsonLd = JSON.stringify(buildStructuredData(siteUrl)).replace(/</g, "\\u003c");
      return html
        .replaceAll("__SITE_URL__", siteUrl)
        .replace(
          "<!--STRUCTURED_DATA-->",
          `<script type="application/ld+json">${jsonLd}</script>`,
        );
    },
  };
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = (env.VITE_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

  return {
    plugins: [react(), brandAssetsPlugin(), seoPlugin(siteUrl)],
    define: {
      // build: the hashed copy in /assets; dev: the original with a version query
      __BRAND_LOGO__: JSON.stringify(
        command === "build"
          ? `/assets/logo-${brandHash("logo.png")}.png`
          : `/brand/logo.png?v=${brandHash("logo.png")}`,
      ),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      proxy: {
        // Dev only: forward /api/* to the live PHP backend (same-origin from the browser).
        "/api": {
          target: "https://nazarabadshop.ir",
          changeOrigin: true,
          secure: true,
        },
      },
    },
    preview: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
    },
  };
});
