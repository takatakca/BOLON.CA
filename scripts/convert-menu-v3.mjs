#!/usr/bin/env node
/**
 * Menu converter: Catalogue produits maître v3 (Markdown exported from Drive) -> src/data/menu-v3.generated.json.
 *
 * Usage: node scripts/convert-menu-v3.mjs <catalogue-v3.md>
 *
 * Output per item: name, category, shelfCents (« Prix en succursale » = the in-store price) and platformCents
 * (« Prix plateforme » = shelf ×1.20, the DoorDash / Uber price). The site's own channels are computed from
 * shelfCents in src/lib/pricing.ts (pickup ×1.15, delivery ×1.20). Nothing is invented: an item without a
 * parsable price is listed in `errors` and the script exits 1.
 */
import { readFileSync, writeFileSync } from "node:fs";

const input = process.argv[2];
if (!input) {
  console.error("usage: node scripts/convert-menu-v3.mjs <catalogue-v3.md>");
  process.exit(2);
}
const text = readFileSync(input, "utf8").replace(/\\([*#_$.\-~()&+=!])/g, "$1");

const money = (s) => {
  const m = /(\d+)[,.](\d{2}) \$/.exec(s ?? "");
  return m ? Number(m[1]) * 100 + Number(m[2]) : null;
};

const items = [];
let cur = null;
for (const raw of text.split("\n")) {
  const line = raw.trimEnd();
  if (line.startsWith("### ")) {
    cur = { name: line.slice(4).trim(), fields: {} };
    items.push(cur);
    continue;
  }
  if (!cur) continue;
  const m = /^- \*\*(.+?)\*\*\s*(.*)$/.exec(line);
  if (m) cur.fields[m[1].replace(/:$/, "").trim()] ??= m[2].trim();
}

const out = [];
const errors = [];
for (const it of items) {
  const find = (prefix) => Object.entries(it.fields).find(([k]) => k.startsWith(prefix))?.[1];
  const shelf = money(find("Prix en succursale"));
  const platform = money(find("Prix plateforme"));
  if (shelf === null || platform === null) {
    errors.push(it.name);
    continue;
  }
  out.push({
    name: it.name,
    category: it.fields["Catégorie"] ?? "",
    shelfCents: shelf,
    platformCents: platform,
    // v3 states platform = shelf ×1.20; a different pair is kept as written and reported.
    platformMatchesShelf: Math.abs(platform - shelf * 1.2) <= 1,
  });
}
writeFileSync(
  new URL("../src/data/menu-v3.generated.json", import.meta.url),
  JSON.stringify({ source: "Catalogue produits maître v3", items: out }, null, 1) + "\n",
);
const odd = out.filter((o) => !o.platformMatchesShelf).map((o) => o.name);
console.log(
  `${out.length} items written; ${odd.length} where platform ≠ shelf ×1.20: ${odd.join(" | ")}`,
);
if (errors.length) {
  console.error(`No price for: ${errors.join(" | ")}`);
  process.exit(1);
}
