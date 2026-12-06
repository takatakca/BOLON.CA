import { describe, expect, it } from "vitest";
import { channelUnitCents } from "@/lib/pricing";

describe("v3 channel prices", () => {
  it("pickup ×1.15, delivery ×1.20, rounded to the cent", () => {
    expect(channelUnitCents(1499, "PICKUP")).toBe(1724);
    expect(channelUnitCents(1499, "DELIVERY")).toBe(1799);
    expect(channelUnitCents(900, "DELIVERY")).toBe(1080);
  });
});
