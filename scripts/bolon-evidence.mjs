// Only summarize captured responses. Never fetch URLs supplied by a sitemap.
const inventory = [
  "/",
  "/marques",
  "/menu",
  "/order",
  "/about",
  "/locations",
  "/locations/ndg",
  "/locations/saint-leonard",
  "/contact",
  "/privacy.html",
  "/gift-cards",
];
const brandPaths = [
  "/",
  "/menu",
  "/locations",
  "/locations/ndg",
  "/locations/saint-leonard",
  "/privacy.html",
  "/data-deletion.html",
  "/account",
  "/offers",
  "/track",
  "/account/sign-in",
  "/account/sign-up",
  "/account/forgot-password",
];
const legacy = ["/meal-listing", "/meal-listing/", "/meal-listing/?lang=es&tag=a&tag=b"];

// Match one observation per method and URL. Health checks also have a phase.
function uniqueRoute(rows, url, method = "GET") {
  const matches = rows.filter((row) => row.method === method && row.url === url);
  return matches.length === 1 ? matches[0] : undefined;
}

export function summarizeHost(host, rows) {
  const find = (path, method = "GET") =>
    uniqueRoute(rows, "https://" + host + path, method);
  const sitemap = find("/sitemap.xml");
  const sitemapMatches =
    sitemap?.http === 200 &&
    sitemap.sitemapCount === inventory.length &&
    Array.isArray(sitemap.sitemapUrls) &&
    sitemap.sitemapUrls.length === inventory.length &&
    inventory.every((path) =>
      sitemap.sitemapUrls.some(
        (entry) => entry?.host === "bolon.ca" && entry.path === path && !entry.invalid,
      ),
    );
  const sitemapUnavailable = inventory.filter((path) => find(path)?.http !== 200);
  const brandIssues = brandPaths.filter((path) => {
    const row = find(path);
    return (
      row?.http !== 200 ||
      row.bolonTitle !== true ||
      row.bmbdTitle !== false ||
      row.bmbdVisibleMarker !== false
    );
  });
  const legacyFailures = [];
  for (const method of ["GET", "HEAD"])
    for (const path of legacy) {
      const row = find(path, method);
      const expected = path.replace(/^\/meal-listing\/?/, "/menu");
      if (row?.http !== 301 || row.location !== expected) legacyFailures.push(method + " " + path);
    }
  return { host, brandIssues, sitemapMatches, sitemapUnavailable, legacyFailures };
}

export const bolonHosts = ["bolon.ca", "www.bolon.ca"];
export const controlPaths = ["/privacy.html", "/data-deletion.html"];

export function parseExpectedSha(args) {
  if (args.length === 0) return null;
  if (args.length !== 2 || args[0] !== "--expect-sha" || !/^[a-f0-9]{40}$/i.test(args[1])) {
    throw new Error("Usage: node scripts/verify-bolon-live.mjs [--expect-sha <40 hex digits>]");
  }
  return args[1].toLowerCase();
}

// A positive result only covers the public HTTP contract of this release.
export function assessRelease(rows, expectedSha) {
  const healthFailures = [];
  for (const host of bolonHosts) {
    for (const phase of ["before", "after"]) {
      const probes = rows.filter(
        (r) => r.method === "GET" && r.url === "https://" + host + "/healthz" && r.phase === phase,
      );
      const r = probes[0];
      if (
        probes.length !== 1 ||
        r.http !== 200 ||
        r.service !== "bmbd" ||
        r.healthStatus !== "ok" ||
        !/^application\/json(?:\s*;|$)/i.test(r.contentType) ||
        !/^[0-9a-f]{40}$/.test(expectedSha) ||
        r.commit !== expectedSha
      ) {
        healthFailures.push(host + " " + phase);
      }
    }
  }
  const controlFailures = controlPaths.filter((path) => {
    const r = uniqueRoute(rows, "https://bmbd.ca" + path);
    return (
      r?.http !== 200 ||
      r.bmbdTitle !== true ||
      r.bmbdVisibleMarker !== true ||
      r.bolonTitle !== false ||
      r.bolonVisibleMarker !== false
    );
  });
  const routesPassed = bolonHosts.every((host) => {
    const get = (path) => uniqueRoute(rows, "https://" + host + path);
    const menu = get("/menu/");
    if (
      get("/robots.txt")?.http !== 200 ||
      ![301, 302, 307, 308].includes(menu?.http) ||
      menu.location !== "/menu"
    )
      return false;
    const report = summarizeHost(host, rows);
    return (
      report.sitemapMatches &&
      !report.sitemapUnavailable.length &&
      !report.brandIssues.length &&
      !report.legacyFailures.length
    );
  });
  const passed = healthFailures.length === 0 && controlFailures.length === 0 && routesPassed;
  return { expectedSha, healthFailures, controlFailures, routesPassed, passed };
}
