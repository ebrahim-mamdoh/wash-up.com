/**
 * Site-wide links in one place, overridable per deployment through env vars (GAP-058, GAP-101).
 * Store links stay null until the apps are live — the badges then say "coming soon" instead of
 * linking back to the page.
 */
const env = (v: string | undefined) => (v && v.trim() ? v.trim().replace(/\/$/, "") : null);

/** Partner portal origin. Stage sets NEXT_PUBLIC_VENDOR_PORTAL_URL to partners-stage.washupapp.com. */
const portal = env(process.env.NEXT_PUBLIC_VENDOR_PORTAL_URL) ?? "https://partners.washupapp.com";

/** One inbox for customers and partners until dedicated addresses exist. */
const contactEmail = env(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "washup.eg@gmail.com";

export type StoreLinks = { appStore: string | null; googlePlay: string | null };

export const SITE = {
  name: "WashUp",
  /** Canonical origin (metadata, Open Graph). Stage sets NEXT_PUBLIC_SITE_URL to stage.washupapp.com. */
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://washupapp.com",
  /** Partner portal (vendor app). */
  partnerPortalUrl: `${portal}/login`,
  /** Partner application registration URL. */
  partnerRegisterUrl: env(process.env.NEXT_PUBLIC_VENDOR_REGISTER_URL) ?? `${portal}/register`,
  /** Store listings of the customer app; null = not published yet. */
  appStoreUrl: env(process.env.NEXT_PUBLIC_APP_STORE_URL),
  playStoreUrl: env(process.env.NEXT_PUBLIC_PLAY_STORE_URL),
  /** Store listings of the wash owner app (WashUp Owner). */
  ownerApp: {
    appStore: env(process.env.NEXT_PUBLIC_OWNER_APP_STORE_URL) ?? "https://apps.apple.com/eg/app/wash-up-owner/id6829429330",
    googlePlay:
      env(process.env.NEXT_PUBLIC_OWNER_PLAY_STORE_URL) ?? "https://play.google.com/store/apps/details?id=com.alnagar.washup.owner",
  } satisfies StoreLinks,
  contactEmail,
  partnersEmail: env(process.env.NEXT_PUBLIC_PARTNERS_EMAIL) ?? contactEmail,
  supportEmail: env(process.env.NEXT_PUBLIC_SUPPORT_EMAIL) ?? contactEmail,
} as const;
