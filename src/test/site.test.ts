import { describe, expect, it } from "vitest";

import { site, whatsappLink } from "@/lib/site";

describe("whatsappLink", () => {
  it("opens wa.me with the Colombian country code", () => {
    expect(whatsappLink()).toBe(`https://wa.me/${site.whatsappNumber}`);
    expect(site.whatsappNumber.startsWith("57")).toBe(true);
  });

  it("encodes the prefilled message", () => {
    expect(whatsappLink("Hola, ¿precio?")).toBe(
      `https://wa.me/${site.whatsappNumber}?text=Hola%2C%20%C2%BFprecio%3F`,
    );
  });
});
