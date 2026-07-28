export const CONFIDENCE_DEFINITIONS = {
  low: {
    definition: "Based on intuition or a few comments",
    corePresentationRule: "Research questions only",
  },
  medium: {
    definition: "Repeated across calls, messages, or applications",
    corePresentationRule: "Supporting examples only",
  },
  high: {
    definition:
      "Repeated across multiple sources and confirmed through interviews or behavior",
    corePresentationRule:
      "Required for core presentation (assertCorePresentationReady)",
  },
} as const;
