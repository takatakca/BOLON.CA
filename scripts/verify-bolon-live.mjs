// Read-only public evidence, not a deployment or transactional test.
import {
  summarizeHost,
  assessRelease,
  parseExpectedSha,
  controlPaths,
  bolonHosts as hosts,
} from "./bolon-evidence.mjs";
import { createHash } from "node:crypto";

// With --expect-sha, exit 1 on a public release mismatch, 2 on invalid arguments.
let expectedSha;
try {
  expectedSha = parseExpectedSha(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
const paths = [
  "/",
  "/menu",
  "/menu/",
  "/marques",
  "/order",
  "/about",
  "/contact",
  "/gift-cards",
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
  "/healthz",
  "/sitemap.xml",
  "/robots.txt",
  "/meal-listing",
  "/meal-listing/",
  "/meal-listing/?lang=es&tag=a&tag=b",
];
const shaPattern = /^[0-9a-f]{40}$/i;
const clean = (value) =>
  String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, 180);

function observe(path, body) {
  if (path === "/healthz") {
    try {
      const obj = JSON.parse(body);
      const revision = obj.commit ?? obj.release_sha ?? obj.sha ?? obj.version;
      return {
        commit:
          typeof obj.commit === "string" && shaPattern.test(obj.commit)
            ? obj.commit.toLowerCase()
            : null,
        healthStatus: clean(obj.status),
        service: clean(obj.service),
        sha: typeof revision === "string" && shaPattern.test(revision) ? revision : null,
      };
    } catch {
      return { healthStatus: "non-JSON", service: null, sha: null };
    }
  }
  if (path === "/sitemap.xml") {
    const urls = [...body.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((m) => {
      try {
        const u = new URL(m[1].trim());
        if (u.href !== "https://bolon.ca" + u.pathname) return { invalid: true };
        return { host: u.hostname, path: u.pathname };
      } catch {
        return { invalid: true };
      }
    });
    return { sitemapCount: urls.length, sitemapUrls: urls.slice(0, 50) };
  }
  if (path === "/robots.txt" || path.startsWith("/meal-listing")) return {};
  const title = clean(body.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
  const visible = body
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, " ");
  return {
    title,
    bolonTitle: /bol[oó]n/i.test(title),
    bolonVisibleMarker: /\bbol[oó]n\b/i.test(visible),
    bmbdTitle: /\bBMBD\b|Bin Molle/i.test(title),
    bmbdVisibleMarker: /\bBMBD\b|Bin Molle/i.test(visible),
  };
}

async function probe(host, path, method = "GET") {
  const url = new URL(path, "https://" + host);
  const started = new Date().toISOString();
  try {
    const response = await fetch(url, {
      method,
      redirect: "manual",
      headers: { "Cache-Control": "no-cache", Accept: "*/*" },
      signal: AbortSignal.timeout(10000),
    });
    const body = method === "HEAD" ? "" : await response.text();
    const rawLocation = response.headers.get("location");
    let location = null;
    if (rawLocation) {
      try {
        const target = new URL(rawLocation, url);
        // Do not follow or disclose query parameters on an external destination.
        location =
          target.origin === url.origin
            ? target.pathname + target.search + (target.hash ? "[fragment]" : "")
            : "[external origin]";
      } catch {
        location = "[invalid]";
      }
    }
    return {
      started,
      finished: new Date().toISOString(),
      method,
      url: url.href,
      http: response.status,
      location,
      contentType: clean(response.headers.get("content-type")),
      cacheControl: clean(response.headers.get("cache-control")),
      vary: clean(response.headers.get("vary")),
      age: clean(response.headers.get("age")),
      bodySha256: method === "HEAD" ? null : createHash("sha256").update(body).digest("hex"),
      ...(method === "GET" ? observe(path, body) : {}),
    };
  } catch (error) {
    return {
      started,
      finished: new Date().toISOString(),
      method,
      url: url.href,
      http: null,
      error: clean(error.cause?.code ?? error.name ?? "request failed"),
    };
  }
}

const all = [];
function record(row) {
  all.push(row);
  console.log(JSON.stringify(row));
}

async function readHealth(phase) {
  const results = await Promise.all(hosts.map((host) => probe(host, "/healthz")));
  for (const row of results) record({ ...row, phase });
}
if (expectedSha) await readHealth("before");
for (const host of hosts) {
  const tasks = paths
    .filter((path) => !expectedSha || path !== "/healthz")
    .map((path) => ({ path, method: "GET" }));
  tasks.push(
    ...paths
      .filter((path) => path.startsWith("/meal-listing"))
      .map((path) => ({ path, method: "HEAD" })),
  );
  for (let i = 0; i < tasks.length; i += 4) {
    const batch = await Promise.all(
      tasks.slice(i, i + 4).map(({ path, method }) => probe(host, path, method)),
    );
    for (const row of batch) record(row);
  }
}
if (expectedSha) {
  for (const path of controlPaths) record(await probe("bmbd.ca", path));
  await readHealth("after");
}
const release = expectedSha ? assessRelease(all, expectedSha) : null;
if (release && !release.passed) process.exitCode = 1;
const health = all.filter((x) => x.url.endsWith("/healthz"));
const allHealthKnown =
  health.length === (expectedSha ? 4 : 2) &&
  health.every((x) => x.http === 200 && x.sha && x.service && x.healthStatus === "ok");
const converged =
  allHealthKnown &&
  health.every((row) => row.sha === health[0].sha && row.service === health[0].service);
console.log(
  JSON.stringify({
    kind: "summary",
    attempted: all.length,
    httpResponses: all.filter((x) => x.http !== null).length,
    healthProofs: health.filter((x) => x.http === 200 && x.sha).length,
    converged: Boolean(converged),
    hostReports: hosts.map((host) => summarizeHost(host, all)),
    ...(release ? { release } : {}),
    fullLiveCertification: false,
    note: "Read-only HTTP evidence only; no browser interactions, merchant transactions, or production change.",
  }),
);
