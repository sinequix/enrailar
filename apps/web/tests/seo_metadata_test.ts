import { assert, assertEquals } from "@std/assert";
import { COPY, SITE_URL } from "../src/copy.ts";
import { apexRedirect, apexUrl, CANONICAL_HOST } from "../src/canonical-host.ts";
import { ACCOUNT_PATHS, accountMetaFor } from "../src/page-metadata.ts";
import { siteJsonLd } from "../src/seo-jsonld.ts";

const TITLE_MIN = 30;
const TITLE_MAX = 60;
const DESC_MIN = 70;
const DESC_MAX = 160;

function assertTitle(value: string, label: string) {
  assert(value.length >= TITLE_MIN, `${label} title too short (${value.length}): ${value}`);
  assert(value.length <= TITLE_MAX, `${label} title too long (${value.length}): ${value}`);
}

function assertDescription(value: string, label: string) {
  assert(value.length >= DESC_MIN, `${label} description too short (${value.length}): ${value}`);
  assert(value.length <= DESC_MAX, `${label} description too long (${value.length}): ${value}`);
}

Deno.test("los títulos y descripciones públicos cubren el umbral de Ahrefs", () => {
  for (const locale of ["es", "en"] as const) {
    const copy = COPY[locale];
    assertTitle(copy.title, `${locale} home`);
    assertDescription(copy.description, `${locale} home`);
    assertTitle(copy.blogMetaTitle, `${locale} blog`);
    assertDescription(copy.blogDeck, `${locale} blog`);
    assertTitle(`${copy.postTitle} · Enrailar`, `${locale} post`);
    assertDescription(copy.postDeck, `${locale} post`);
    for (const path of ACCOUNT_PATHS) {
      const meta = accountMetaFor(locale, path);
      assertTitle(meta.title, `${locale} ${path}`);
      assertDescription(meta.description, `${locale} ${path}`);
    }
  }
  const layout = Deno.readTextFileSync(new URL("../app/layout.tsx", import.meta.url));
  const layoutTitle = layout.match(/title: "([^"]+)"/)?.[1] ?? "";
  const layoutDesc = layout.match(/description: "([^"]+)"/)?.[1] ?? "";
  assertTitle(layoutTitle, "layout");
  assertDescription(layoutDesc, "layout");
});

Deno.test("las páginas de cuenta declaran canonical al apex y noindex", () => {
  const helper = Deno.readTextFileSync(new URL("../src/page-metadata.ts", import.meta.url));
  assert(helper.includes('robots: { index: false, follow: true }'));
  assert(helper.includes("canonical: url"));
  assert(helper.includes("SITE_URL"));
  for (const path of ACCOUNT_PATHS) {
    const source = Deno.readTextFileSync(new URL(`../app/[locale]${path}/page.tsx`, import.meta.url));
    assert(source.includes("generateMetadata"));
    assert(source.includes("accountMetadata"));
    assert(source.includes(`"${path}"`));
    for (const locale of ["es", "en"] as const) {
      assertEquals(accountMetaFor(locale, path).title.includes("Enrailar"), true);
    }
  }
});

Deno.test("www.enrailar.com redirige al host canónico", () => {
  assertEquals(CANONICAL_HOST, "enrailar.com");
  const page = new URL("https://www.enrailar.com/es/cuenta/crear?x=1");
  const apex = apexUrl(page);
  assertEquals(apex?.href, "https://enrailar.com/es/cuenta/crear?x=1");
  const get = apexRedirect(page, "GET");
  assertEquals(get?.status, 301);
  assertEquals(get?.headers.get("location"), "https://enrailar.com/es/cuenta/crear?x=1");
  const post = apexRedirect(new URL("https://www.enrailar.com/api/auth/ok"), "POST");
  assertEquals(post?.status, 308);
  assertEquals(post?.headers.get("location"), "https://enrailar.com/api/auth/ok");
  assertEquals(apexRedirect(new URL("https://enrailar.com/es"), "GET"), null);
  assertEquals(apexUrl(new URL("https://preview.example.workers.dev/es")), null);
  const worker = Deno.readTextFileSync(new URL("../worker/index.ts", import.meta.url));
  assert(worker.includes("apexRedirect"));
});

Deno.test("el home publica Organization y WebSite en JSON-LD sin datos inventados", () => {
  for (const locale of ["es", "en"] as const) {
    const data = siteJsonLd(locale);
    const graph = data["@graph"] as Array<Record<string, unknown>>;
    const org = graph.find((node) => node["@type"] === "Organization") as Record<string, unknown>;
    const site = graph.find((node) => node["@type"] === "WebSite") as Record<string, unknown>;
    assertEquals(org?.name, "Enrailar");
    assertEquals(org?.url, SITE_URL);
    assertEquals(org?.description, COPY[locale].footer.about);
    assertEquals(org?.logo, `${SITE_URL}/brand/icon-512.png`);
    const parent = org?.parentOrganization as Record<string, unknown>;
    assertEquals(parent?.name, "Sinequix");
    assertEquals(parent?.url, "https://sinequix.com");
    assertEquals(org?.sameAs, ["https://github.com/sinequix/enrailar"]);
    assertEquals(site?.url, SITE_URL);
    assertEquals(site?.publisher, { "@id": `${SITE_URL}/#organization` });
  }
  const home = Deno.readTextFileSync(new URL("../app/[locale]/page.tsx", import.meta.url));
  assert(home.includes("siteJsonLd"));
  assert(home.includes("<JsonLd"));
});
