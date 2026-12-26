import { test } from "vitest";
import assert from "node:assert/strict";
import { summarizeHost, parseExpectedSha, assessRelease } from "./bolon-evidence.mjs";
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

const target = "a".repeat(40);
function releaseRows() {
  const health = (phase) =>
    get("/healthz", {
      phase,
      service: "bmbd",
      healthStatus: "ok",
      sha: target,
      commit: target,
      contentType: "application/json; charset=utf-8",
    });
  return [
    ...[host, "www.bolon.ca"].flatMap((domain) =>
      [
        health("before"),
        ...rows(),
        get("/robots.txt"),
        get("/menu/", { http: 307, location: "/menu" }),
        health("after"),
      ].map((row) => ({
        ...row,
        url: row.url.replace(host, domain),
      })),
    ),
    ...["privacy.html", "data-deletion.html"].map((p) => ({
      ...get("/" + p),
      url: "https://bmbd.ca/" + p,
      bmbdTitle: true,
      bolonTitle: false,
      bmbdVisibleMarker: true,
      bolonVisibleMarker: false,
    })),
  ];
}

test("only an explicit full SHA enables the release check", () => {
  assert.equal(parseExpectedSha([]), null);
  assert.equal(parseExpectedSha(["--expect-sha", target.toUpperCase()]), target);
  for (const args of [
    ["--expect-sha"],
    ["--expect-sha", "a".repeat(8)],
    ["--expect-sha", "z".repeat(40)],
    ["--expect-sha", target, "extra"],
    ["--bad", target],
  ])
    assert.throws(() => parseExpectedSha(args));
});

test("both domains must serve the requested build before and after the checks", () => {
  assert.equal(assessRelease(releaseRows(), target).passed, true);
  const r = releaseRows();
  const stale = assessRelease(r, "b".repeat(40));
  assert.equal(stale.passed, false);
  assert.equal(stale.healthFailures.length, 4);
  const after = r.find((x) => x.phase === "after");
  after.commit = after.sha = "b".repeat(40);
  assert.deepEqual(assessRelease(r, target).healthFailures, ["bolon.ca after"]);
});

test("a duplicate, missing or ambiguous health result cannot prove the release", () => {
  const r = releaseRows();
  assert.equal(assessRelease(r.slice(1), target).passed, false);
  assert.equal(assessRelease([r[0], ...r], target).passed, false);
  for (const change of [
    { service: "other" },
    { healthStatus: "error" },
    { http: 503 },
    { commit: null },
    { contentType: "text/html" },
    { contentType: "application/jsonp" },
  ])
    assert.equal(assessRelease([{ ...r[0], ...change }, ...r.slice(1)], target).passed, false);
});

test("a matching SHA cannot compensate for a regression on either storefront", () => {
  for (const [url, change] of [
    ["https://www.bolon.ca/account", { bmbdVisibleMarker: true }],
    ["https://bolon.ca/sitemap.xml", { sitemapCount: 10 }],
    ["https://bolon.ca/meal-listing", { location: "/other" }],
    ["https://bmbd.ca/privacy.html", { bolonVisibleMarker: true }],
    ["https://bmbd.ca/data-deletion.html", { bmbdTitle: false }],
  ]) {
    const r = releaseRows();
    Object.assign(
      r.find((x) => x.url === url),
      change,
    );
    assert.equal(assessRelease(r, target).passed, false);
  }
  assert.equal(assessRelease(releaseRows().slice(0, -1), target).passed, false);
});

test("incomplete auxiliary responses and incorrect menu redirects fail closed", () => {
  for (const [path, patch] of [
    ["/robots.txt", { http: null }],
    ["/menu/", { http: 404 }],
    ["/menu/", { location: "/other" }],
  ]) {
    const r = releaseRows();
    Object.assign(
      r.find((x) => x.url === "https://bolon.ca" + path),
      patch,
    );
    assert.equal(assessRelease(r, target).passed, false);
  }
});

test("conflicting route evidence fails in either order without mixing hosts or methods", () => {
  for (const [url, method] of [
    ["https://www.bolon.ca/account", "GET"],
    ["https://bolon.ca/sitemap.xml", "GET"],
    ["https://www.bolon.ca/robots.txt", "GET"],
    ["https://bolon.ca/menu/", "GET"],
    ["https://bolon.ca/meal-listing/", "HEAD"],
    ["https://bmbd.ca/privacy.html", "GET"],
  ]) {
    const good = releaseRows();
    const bad = { url, method, http: 503 };
    for (const sample of [
      [...good, bad],
      [bad, ...good],
    ]) {
      assert.equal(assessRelease(sample, target).passed, false, method + " " + url);
    }
  }
});

test("partial brand observations cannot count as explicit negative markers", () => {
  for (const [url, key] of [
    ["https://bolon.ca/menu", "bmbdVisibleMarker"],
    ["https://www.bolon.ca/account", "bmbdTitle"],
    ["https://bmbd.ca/privacy.html", "bolonTitle"],
  ]) {
    const sample = releaseRows();
    delete sample.find((row) => row.url === url)[key];
    assert.equal(assessRelease(sample, target).passed, false, url + " " + key);
  }
});

test("incomplete sitemap evidence fails without throwing or trusting the count alone", () => {
  for (const urls of [
    null,
    undefined,
    {},
    [null],
    [...inventory.map((path) => ({ host, path })), null],
  ]) {
    const sample = releaseRows();
    sample.find((row) => row.url === "https://bolon.ca/sitemap.xml").sitemapUrls = urls;
    assert.equal(assessRelease(sample, target).passed, false);
  }
});
