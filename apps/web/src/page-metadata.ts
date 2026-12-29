import { COPY, isLocale, OG_IMAGE, SITE_URL, type Locale } from "./copy.ts";

export const ACCOUNT_PATHS = ["/cuenta/crear", "/cuenta/ingresar", "/cuenta/recuperar", "/cuenta/verificar", "/cuenta/seguridad"] as const;

export type AccountPath = (typeof ACCOUNT_PATHS)[number];

const ACCOUNT_META_KEY = {
  "/cuenta/crear": "crear",
  "/cuenta/ingresar": "ingresar",
  "/cuenta/recuperar": "recuperar",
  "/cuenta/verificar": "verificar",
  "/cuenta/seguridad": "seguridad",
} as const;

/** Títulos y descripciones de las páginas de cuenta, con canonical al apex y noindex. */
export function accountMetadata(locale: string, path: AccountPath) {
  if (!isLocale(locale)) return {};
  const meta = COPY[locale].account.meta[ACCOUNT_META_KEY[path]];
  const url = `${SITE_URL}/${locale}${path}`;
  return {
    title: meta.title,
    description: meta.description,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      siteName: "Enrailar",
      title: meta.title,
      description: meta.description,
      url,
      images: [OG_IMAGE],
    },
  };
}

export function accountMetaFor(locale: Locale, path: AccountPath) {
  return COPY[locale].account.meta[ACCOUNT_META_KEY[path]];
}
