/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional: base URL of the production PHP backend (no trailing slash). */
  readonly VITE_API_BASE_URL?: string;
  /** Optional: canonical public URL of the site, used in <head> metadata. */
  readonly VITE_SITE_URL?: string;
}

/** Injected by vite.config.ts — cache-safe URL of the brand logo. */
declare const __BRAND_LOGO__: string;
