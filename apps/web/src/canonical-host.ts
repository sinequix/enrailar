/** Host canónico del sitio público. `www` se redirige acá para no duplicar URLs. */
export const CANONICAL_HOST = "enrailar.com";

/** Si el pedido llegó a www.enrailar.com, devuelve la URL en el host canónico. */
export function apexUrl(url: URL): URL | null {
  if (url.hostname.toLowerCase() !== `www.${CANONICAL_HOST}`) return null;
  const next = new URL(url);
  next.hostname = CANONICAL_HOST;
  return next;
}

/** 301 en GET/HEAD (SEO); 308 en el resto para no cambiar el método. */
export function apexRedirect(url: URL, method: string): Response | null {
  const target = apexUrl(url);
  if (!target) return null;
  const verb = method.toUpperCase();
  const status = verb === "GET" || verb === "HEAD" ? 301 : 308;
  return Response.redirect(target, status);
}
