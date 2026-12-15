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

export function summarizeHost(host, rows) {
  const find = (path, method = "GET") =>
    rows.find((x) => x.method === method && x.url === "https://" + host + path);
  const sitemap = find("/sitemap.xml");
  const sitemapMatches =
    sitemap?.http === 200 &&
    sitemap.sitemapCount === inventory.length &&
    inventory.every((path) =>
      sitemap.sitemapUrls.some(
        (entry) => entry.host === "bolon.ca" && entry.path === path && !entry.invalid,
      ),
    );
  const sitemapUnavailable = inventory.filter((path) => find(path)?.http !== 200);
  const brandIssues = brandPaths.filter((path) => {
    const row = find(path);
    return row?.http !== 200 || !row.bolonTitle || row.bmbdTitle || row.bmbdVisibleMarker;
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
