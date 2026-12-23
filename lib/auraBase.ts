/**
 * The Aura pages are served from two hosts:
 *
 *   aura.adenleabiodun.com/privacy   (subdomain, middleware rewrites to /aura/privacy)
 *   adenleabiodun.com/aura/privacy   (apex path)
 *
 * Links must be emitted for the host that is actually serving the request, or the
 * server HTML would carry /aura/... on the subdomain and every click would take a
 * redirect hop. Resolving this at render time keeps the markup correct before any
 * JavaScript runs.
 */
const AURA_HOSTS = new Set(["aura.adenleabiodun.com", "aura.localhost"]);

export function auraBaseFromHost(host?: string | null): string {
  const name = (host ?? "").split(":")[0].toLowerCase();
  return AURA_HOSTS.has(name) ? "" : "/aura";
}

/** Builds the href for an Aura path on the current host. */
export function auraHref(base: string, path: string): string {
  if (path === "/") return base || "/";
  return `${base}${path}`;
}
