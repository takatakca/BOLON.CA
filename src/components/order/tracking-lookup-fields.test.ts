import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TrackingLookupFields } from "./tracking-lookup-fields";

describe("Café Bolon tracking lookup field labels", () => {
  it.each([
    ["en", "Phone number used for the order", "Order code"],
    ["fr", "Numéro utilisé pour la commande", "Code de commande"],
    ["es", "Número de teléfono usado para el pedido", "Código del pedido"],
  ] as const)("renders two persistent, nested labels in %s", (lang, phoneLabel, codeLabel) => {
    const html = renderToStaticMarkup(
      createElement(TrackingLookupFields, {
        lang,
        phone: "5555550100",
        code: "ABCD",
        onPhoneChange: () => undefined,
        onCodeChange: () => undefined,
      }),
    );
    const fields = html.match(/<label\b[^>]*>.*?<\/label>/g) ?? [];
    expect(fields).toHaveLength(2);
    expect(fields[0]).toContain(`<span>${phoneLabel}</span><input`);
    expect(fields[0]).toContain('type="tel"');
    expect(fields[0]).toContain('value="5555550100"');
    expect(fields[1]).toContain(`<span>${codeLabel}</span><input`);
    expect(fields[1]).toContain('value="ABCD"');
    expect(html).not.toContain("placeholder=");
  });

  it("uses the same labeled fields in both tracking forms", () => {
    const route = readFileSync(new URL("../../routes/track.tsx", import.meta.url), "utf8");
    expect(route.match(/<TrackingLookupFields\b/g)).toHaveLength(2);
  });
});
