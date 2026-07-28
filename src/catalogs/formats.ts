export const PRESENTATION_FORMATS = [
  "webinar",
  "challenge",
  "workshop",
  "masterclass",
  "keynote",
  "vsl",
  "podcast",
  "book",
  "fulfillment_upsell",
] as const;

export type PresentationFormat = (typeof PRESENTATION_FORMATS)[number];

export type FormatSelectionInput = {
  beliefChangeRequired: "low" | "moderate" | "high";
  trustRequired: "low" | "moderate" | "high";
  implementationBeforeSale: boolean;
  offerComplexity: "simple" | "moderate" | "complex";
  audienceWarmth: "cold" | "warm" | "customer";
  goal: "convert" | "authority" | "ascend" | "educate";
};

export type FormatPriorityRule = {
  n: number;
  label: string;
  primary: PresentationFormat;
  when: (input: FormatSelectionInput) => boolean;
};

/**
 * SDK convention format_priority_v1 — first match wins.
 * alternatives = next two matching rows' unique primaries.
 */
export const FORMAT_PRIORITY_RULES: FormatPriorityRule[] = [
  {
    n: 1,
    label: 'goal === "ascend" OR audienceWarmth === "customer"',
    primary: "fulfillment_upsell",
    when: (i) => i.goal === "ascend" || i.audienceWarmth === "customer",
  },
  {
    n: 2,
    label: 'goal === "authority" AND offerComplexity === "complex"',
    primary: "keynote",
    when: (i) => i.goal === "authority" && i.offerComplexity === "complex",
  },
  {
    n: 3,
    label: 'goal === "authority"',
    primary: "book",
    when: (i) => i.goal === "authority",
  },
  {
    n: 4,
    label:
      'implementationBeforeSale === true AND offerComplexity !== "simple"',
    primary: "workshop",
    when: (i) =>
      i.implementationBeforeSale === true && i.offerComplexity !== "simple",
  },
  {
    n: 5,
    label: 'beliefChangeRequired === "high" AND trustRequired === "high"',
    primary: "challenge",
    when: (i) =>
      i.beliefChangeRequired === "high" && i.trustRequired === "high",
  },
  {
    n: 6,
    label: 'trustRequired === "high" AND beliefChangeRequired !== "high"',
    primary: "podcast",
    when: (i) =>
      i.trustRequired === "high" && i.beliefChangeRequired !== "high",
  },
  {
    n: 7,
    label: 'audienceWarmth === "cold" AND beliefChangeRequired === "high"',
    primary: "masterclass",
    when: (i) =>
      i.audienceWarmth === "cold" && i.beliefChangeRequired === "high",
  },
  {
    n: 8,
    label: 'offerComplexity === "simple" AND beliefChangeRequired === "low"',
    primary: "vsl",
    when: (i) =>
      i.offerComplexity === "simple" && i.beliefChangeRequired === "low",
  },
  {
    n: 9,
    label: "default",
    primary: "webinar",
    when: () => true,
  },
];

export const RULE_LABELS: Record<number, string> = Object.fromEntries(
  FORMAT_PRIORITY_RULES.map((r) => [r.n, r.label]),
);
