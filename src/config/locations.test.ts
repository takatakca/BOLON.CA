import { describe, expect, it } from "vitest";
import { locationBySlug, orderLocationFor, NDG_LOCATION_ID } from "./locations";
import { getBrand, liveLinks, DEFAULT_BRAND_ID } from "./brands";

describe("Café Bolon kitchen routing", () => {
  it("keeps NDG online ordering and its verified Uber store together", () => {
    const ndg = locationBySlug("ndg")!;
    expect(orderLocationFor(ndg.id)).toBe(NDG_LOCATION_ID);
    expect(ndg.ordering.uberEats).toContain("/bolon-cafe-ndg/jZEaAyR8U6KS2lk4CPM1kg");
  });

  it("keeps Saint-Léonard open for phone inquiries without routing to NDG", () => {
    const store = locationBySlug("saint-leonard")!;
    expect(store.lifecycleStatus).toBe("open");
    expect(store.phone?.e164).toBe("+14509994999");
    expect(orderLocationFor(store.id)).toBeNull();
    expect(liveLinks(getBrand(DEFAULT_BRAND_ID), store.kitchen)).toEqual([]);
    expect(orderLocationFor("retired-location")).toBeNull();
  });
});
