import { describe, expect, it } from "vitest";
import v3 from "../menu-v3.generated.json";
import snapshot from "../clover/inventory.snapshot.json";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

/** v3 itself marks these as "à vérifier par Matt" (docs/BLOCAGES.md): shelf price differs from the Clover item. */
const KNOWN_DIFFERENCES = new Set([norm("Poutine Steak")]);

describe("Clover menu vs Catalogue produits maître v3", () => {
  const byName = new Map(v3.items.map((i) => [norm(i.name), i]));

  it("every Clover item that is in v3 sells at the v3 shelf price", () => {
    const wrong: string[] = [];
    for (const item of snapshot.items) {
      const ref = byName.get(norm(item.name));
      if (!ref || KNOWN_DIFFERENCES.has(norm(item.name))) continue;
      if (item.price !== ref.shelfCents)
        wrong.push(`${item.name}: ${item.price} vs ${ref.shelfCents}`);
    }
    expect(wrong).toEqual([]);
  });

  it("does not sell the items v3 removed", () => {
    const names = snapshot.items.map((i) => norm(i.name));
    expect(names.some((n) => n.includes("cleanwater"))).toBe(false);
    expect(names.some((n) => n.includes("chocolatchips"))).toBe(false);
  });

  it("uses the word « breuvage », never « boisson », in the v3 categories", () => {
    expect(v3.items.some((i) => /boisson/i.test(i.category))).toBe(false);
  });
});
