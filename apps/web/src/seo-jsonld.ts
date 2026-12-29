import { COPY, type Locale, REPO_URL, SINEQUIX_URL, SITE_URL } from "./copy.ts";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Organization + WebSite con datos que ya publica el pie. Sin fechas, direcciones ni redes inventadas. */
export function siteJsonLd(locale: Locale) {
  const copy = COPY[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "Enrailar",
        url: SITE_URL,
        description: copy.footer.about,
        logo: `${SITE_URL}/brand/icon-512.png`,
        parentOrganization: {
          "@type": "Organization",
          name: "Sinequix",
          url: SINEQUIX_URL,
        },
        sameAs: [REPO_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Enrailar",
        inLanguage: locale === "es" ? "es-AR" : "en",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}
