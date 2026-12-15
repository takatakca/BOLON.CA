import { test } from "vitest";
import assert from "node:assert/strict";
import { summarizeHost } from "./bolon-evidence.mjs";
const host = "bolon.ca";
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
function get(path, details = {}) {
  return {
    url: "https://" + host + path,
    method: "GET",
    http: 200,
    bolonTitle: true,
    bmbdTitle: false,
    bmbdVisibleMarker: false,
    ...details,
  };
}
function rows() {
  const slugs = [
    ...inventory,
    "/data-deletion.html",
    "/account",
    "/offers",
    "/track",
    "/account/sign-in",
    "/account/sign-up",
    "/account/forgot-password",
  ];
  return [
    ...slugs.map((path) => get(path)),
    get("/sitemap.xml", {
      sitemapCount: 11,
      sitemapUrls: inventory.map((path) => ({ path, host })),
    }),
    ...["GET", "HEAD"].flatMap((method) =>
      ["", "/", "/?lang=es&tag=a&tag=b"].map((suffix) =>
        get("/meal-listing" + suffix, { method, http: 301, location: "/menu" + suffix.slice(1) }),
      ),
    ),
  ];
}
test("all expected responses are required on each host", () => {
  assert.deepEqual(summarizeHost(host, rows()), {
    host,
    brandIssues: [],
    sitemapMatches: true,
    sitemapUnavailable: [],
    legacyFailures: [],
  });
  const empty = summarizeHost("www.bolon.ca", rows());
  assert.equal(empty.sitemapMatches, false);
  assert.equal(empty.brandIssues.length, 13);
  assert.equal(empty.sitemapUnavailable.length, 11);
  assert.equal(empty.legacyFailures.length, 6);
});
test("a valid title cannot hide stale body copy, the restaurant directory is excluded", () => {
  const r = rows();
  r.find((x) => x.url.endsWith("/account")).bmbdVisibleMarker = true;
  r.find((x) => x.url.endsWith("/marques")).bmbdVisibleMarker = true;
  assert.deepEqual(summarizeHost(host, r).brandIssues, ["/account"]);
});
test("a duplicate sitemap entry or failed route is not a complete sitemap", () => {
  const r = rows();
  const m = r.find((x) => x.sitemapUrls);
  m.sitemapUrls[1] = m.sitemapUrls[0];
  r.find((x) => x.url.endsWith("/order")).http = null;
  assert.equal(summarizeHost(host, r).sitemapMatches, false);
  assert.deepEqual(summarizeHost(host, r).sitemapUnavailable, ["/order"]);
});
test("HEAD must preserve repeated tags even when GET passes", () => {
  const r = rows();
  r.at(-1).location = "/menu?lang=es&tag=b";
  assert.deepEqual(summarizeHost(host, r).legacyFailures, [
    "HEAD /meal-listing/?lang=es&tag=a&tag=b",
  ]);
});
