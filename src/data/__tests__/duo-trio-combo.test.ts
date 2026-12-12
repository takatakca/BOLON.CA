import { describe, expect, it } from "vitest";
import snapshot from "../clover/inventory.snapshot.json";

type Group = { id: string; name: string; modifiers: { name: string; price: number }[] };
type Item = { name: string; categoryIds: string[]; modifierGroupIds: string[] };

const groups = snapshot.modifierGroups as unknown as Group[];
const items = snapshot.items as unknown as Item[];
const catName = new Map(
  (snapshot.categories as { id: string; name: string }[]).map((c) => [c.id, c.name]),
);

// Catalogue maître v3, règle 5 : DUO +2,50 $ (breuvage), TRIO +5,00 $ (petite frite + breuvage),
// COMBO +7,00 $ (petite poutine + breuvage). Ajoutés à un plat principal seulement.
const RULES = [
  { key: "DUO", match: /^duo\s*—\s*breuvage$/i, cents: 250 },
  { key: "TRIO", match: /^trio\s*—\s*petite frite/i, cents: 500 },
  { key: "COMBO", match: /^combo\s*—\s*petite poutine/i, cents: 700 },
] as const;

const NOT_MAIN = new Set([
  "Breuvages",
  "Desserts",
  "EXTRA",
  "Bol Choix du Chef",
  "Family Combos",
  "Trios #1 à #18",
  "Promo Pizza",
  "Double 2x Pizza",
]);

describe.each(RULES)("règle $key", ({ match, cents }) => {
  const group = groups.find((g) => match.test(g.name));

  it("existe dans Clover avec le bon supplément sur chaque option", () => {
    expect(group).toBeDefined();
    expect(group!.modifiers.length).toBeGreaterThan(0);
    expect(new Set(group!.modifiers.map((m) => m.price))).toEqual(new Set([cents]));
  });

  it("n'est offerte que sur des plats principaux", () => {
    const withGroup = items.filter((i) => i.modifierGroupIds.includes(group!.id));
    expect(withGroup.length).toBeGreaterThan(0);
    for (const i of withGroup) {
      for (const c of i.categoryIds)
        expect(NOT_MAIN.has(catName.get(c) ?? ""), `${i.name} (${catName.get(c)})`).toBe(false);
    }
  });
});
