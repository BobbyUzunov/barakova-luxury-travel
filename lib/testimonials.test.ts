import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getSiteContent } from "../constants/content-by-locale";
import { getPublishableTestimonials } from "../constants/testimonials";

describe("getPublishableTestimonials", () => {
  it("keeps only entries with both a quote and a name", () => {
    const result = getPublishableTestimonials([
      { quote: "Прекрасно пътуване.", name: "Мария" },
      { quote: "  ", name: "Иван" },
      { quote: "Чудесно.", name: "" },
    ]);
    assert.deepEqual(result, [{ quote: "Прекрасно пътуване.", name: "Мария" }]);
  });

  it("has testimonial copy for every locale", () => {
    for (const locale of ["bg", "en"] as const) {
      assert.ok(getSiteContent(locale).testimonials.section.title.trim());
    }
  });
});
