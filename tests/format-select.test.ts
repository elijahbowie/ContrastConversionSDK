import { describe, expect, it } from "vitest";
import {
  selectPresentationFormat,
  type FormatSelectionInput,
} from "../src/index.js";

const base: FormatSelectionInput = {
  beliefChangeRequired: "moderate",
  trustRequired: "moderate",
  implementationBeforeSale: false,
  offerComplexity: "moderate",
  audienceWarmth: "warm",
  goal: "convert",
};

describe("format-select", () => {
  it("rule 1 ascend → fulfillment_upsell", () => {
    const r = selectPresentationFormat({ ...base, goal: "ascend" });
    expect(r.ok && r.value.primary).toBe("fulfillment_upsell");
    expect(r.ok && r.value.matchedRule).toBe(1);
  });

  it("rule 1 customer → fulfillment_upsell", () => {
    const r = selectPresentationFormat({
      ...base,
      audienceWarmth: "customer",
    });
    expect(r.ok && r.value.primary).toBe("fulfillment_upsell");
  });

  it("rule 2 authority+complex → keynote", () => {
    const r = selectPresentationFormat({
      ...base,
      goal: "authority",
      offerComplexity: "complex",
    });
    expect(r.ok && r.value.primary).toBe("keynote");
    expect(r.ok && r.value.matchedRule).toBe(2);
  });

  it("rule 3 authority → book", () => {
    const r = selectPresentationFormat({
      ...base,
      goal: "authority",
      offerComplexity: "simple",
    });
    expect(r.ok && r.value.primary).toBe("book");
    expect(r.ok && r.value.matchedRule).toBe(3);
  });

  it("rule 4 workshop", () => {
    const r = selectPresentationFormat({
      ...base,
      implementationBeforeSale: true,
      offerComplexity: "moderate",
    });
    expect(r.ok && r.value.primary).toBe("workshop");
    expect(r.ok && r.value.matchedRule).toBe(4);
  });

  it("rule 5 challenge", () => {
    const r = selectPresentationFormat({
      ...base,
      beliefChangeRequired: "high",
      trustRequired: "high",
    });
    expect(r.ok && r.value.primary).toBe("challenge");
    expect(r.ok && r.value.matchedRule).toBe(5);
  });

  it("rule 6 podcast", () => {
    const r = selectPresentationFormat({
      ...base,
      trustRequired: "high",
      beliefChangeRequired: "moderate",
    });
    expect(r.ok && r.value.primary).toBe("podcast");
    expect(r.ok && r.value.matchedRule).toBe(6);
  });

  it("rule 7 masterclass", () => {
    const r = selectPresentationFormat({
      ...base,
      audienceWarmth: "cold",
      beliefChangeRequired: "high",
      trustRequired: "moderate",
    });
    expect(r.ok && r.value.primary).toBe("masterclass");
    expect(r.ok && r.value.matchedRule).toBe(7);
  });

  it("rule 8 vsl", () => {
    const r = selectPresentationFormat({
      ...base,
      offerComplexity: "simple",
      beliefChangeRequired: "low",
    });
    expect(r.ok && r.value.primary).toBe("vsl");
    expect(r.ok && r.value.matchedRule).toBe(8);
  });

  it("default webinar", () => {
    const r = selectPresentationFormat(base);
    expect(r.ok && r.value.primary).toBe("webinar");
    expect(r.ok && r.value.matchedRule).toBe(9);
    expect(r.ok && r.value.alternatives).toEqual([]);
  });
});
