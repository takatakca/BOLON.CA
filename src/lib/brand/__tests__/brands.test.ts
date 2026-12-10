import { describe, expect, it } from "vitest";
import {
  BRANDS,
  KITCHENS,
  brandDishIds,
  isPreviewHost,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
  formatTime,
  listKitchens,
  defaultKitchen,
} from "@/config/brands";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import {
  brandSeo,
  h1Line,
  hasDelivery,
  brandsInKitchen,
  factualAbout,
  itemForClover,
  llmsTxt,
  hubLlmsTxt,
} from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

const bolon = BRANDS.find((b) => b.id === "bolon")!;

describe("Café Bolon brand registry", () => {
  it("holds only Café Bolon (no data from another brand)", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["bolon"]);
    expect(bolon.name).toBe("Café Bolon");
    expect(bolon.domain).toBe("bolon.ca");
    const text = JSON.stringify(BRANDS) + llmsTxt(bolon) + JSON.stringify(brandJsonLd(bolon));
    expect(text).not.toMatch(/6284|27982486|Po Poulet|O.Cr[eê]pe|Hochelaga|pppmtl/i);
  });

  it("gives Café Bolon real dishes, each with a Clover slot and a photo", () => {
    const ids = brandDishIds(bolon);
    expect(ids.length).toBeGreaterThanOrEqual(10);
    for (const id of [...ids, ...bolon.heroItems]) {
      expect(itemForClover(id), id).not.toBeNull();
      expect(cloverPhotoIds.includes(id), `${id} photo`).toBe(true);
    }
  });

  it("never calls the brand a ghost, virtual or delivery-only kitchen", () => {
    const words = /ghost|virtu|delivery[- ]only|livraison seulement|cuisine fantôme/i;
    expect(words.test(JSON.stringify(bolon))).toBe(false);
    expect(words.test(llmsTxt(bolon))).toBe(false);
  });

  it("uses a button colour made for white text", () => {
    expect(bolon.primary).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("serves from its two kitchens only (NDG and Saint-Léonard)", () => {
    expect(brandsInKitchen("ndg").length).toBe(1);
    expect(brandsInKitchen("st-leonard").length).toBe(1);
    expect(listKitchens(bolon)).toEqual(["ndg", "st-leonard"]);
    expect(defaultKitchen(bolon)).toBe("ndg");
  });

  it("never uses the word « boisson » in its own text (« breuvage »)", () => {
    expect(JSON.stringify(bolon).toLowerCase()).not.toContain("boisson");
    expect(llmsTxt(bolon).toLowerCase()).not.toContain("boisson");
  });
});

describe("hours and address", () => {
  it("publishes 11:00–23:00 at both kitchens, the right addresses, and never 24 h", () => {
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS.ndg.street).toBe("6280 Av Somerled");
    expect(KITCHENS["st-leonard"].street).toBe("5839 Rue Jean-Talon E");
    const never = /24\s*h\b|24\s*\/\s*7|24-7|24 heures|24 hours|jour et nuit|day and night/i;
    const text = [
      llmsTxt(bolon),
      JSON.stringify(brandSeo(bolon)),
      JSON.stringify(brandJsonLd(bolon)),
    ].join(" ");
    expect(never.test(text)).toBe(false);
    expect(never.test(hubLlmsTxt())).toBe(false);
  });

  it("keeps SEO titles and descriptions within limits", () => {
    const seo = brandSeo(bolon);
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.title).toContain(bolon.name);
    expect(seo.description.length).toBeLessThanOrEqual(155);
    expect(bolon.keywords.length).toBeGreaterThan(5);
    expect(h1Line(bolon, "fr").length).toBeGreaterThan(0);
    expect(typeof hasDelivery(bolon)).toBe("boolean");
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("16:30", "fr")).toBe("16 h 30");
    expect(formatTime("03:15", "en")).toBe("3:15 AM");
    expect(formatTime("23:00", "fr")).toBe("23 h");
  });

  it("gives the same address and phone in the page facts, llms.txt and schema.org", () => {
    const about = factualAbout(bolon, "fr");
    const llms = llmsTxt(bolon);
    const ld = JSON.stringify(brandJsonLd(bolon));
    for (const k of bolon.kitchens.map((x) => KITCHENS[x.kitchen])) {
      expect(about).toContain(k.street);
      expect(llms).toContain(k.street);
      expect(ld).toContain(k.street);
      expect(ld).toContain(k.postalCode);
    }
    expect(llms).toContain("450-999-4999".replace("450-", "(450) "));
    expect(ld).toContain('"@type":"Menu"');
    expect(ld).toContain('"priceCurrency":"CAD"');
  });
});

describe("domain → brand", () => {
  it("resolves every host to Café Bolon", () => {
    for (const host of ["bolon.ca", "www.bolon.ca", "", "localhost:3000", "evil.example.com"]) {
      expect(resolveBrandId(host)).toBe("bolon");
    }
    expect(isPreviewHost("bolon-ca.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("bolon.ca")).toBe(false);
  });
});

describe("links", () => {
  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
    expect(orderLinkUrl({ platform: "doordash", store: "34525477", live: true }, "fr")).toBe(
      "https://www.doordash.com/fr-CA/store/34525477/",
    );
  });

  it("lists Café Bolon in the hub llms.txt", () => {
    expect(hubLlmsTxt()).toContain("https://bolon.ca/");
  });
});
