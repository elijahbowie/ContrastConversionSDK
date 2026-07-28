export const FRAMEWORKS = {
  TRACE: [
    "Track symptoms",
    "Record coping",
    "Ask what's normal",
    "Calculate cost",
    "Examine competing explanations",
  ],
  CAUSE: [
    "Capture pattern",
    "Articulate accepted explanation",
    "Uncover competing mechanisms",
    "Select best",
    "Establish leverage",
  ],
  SHIFT: [
    "State old belief",
    "Highlight gap",
    "Introduce interpretation",
    "Frame new category",
    "Turn into portable thesis",
  ],
  PROVE: [
    "Present pattern",
    "Reveal contradiction",
    "Outline mechanism",
    "Validate evidence",
    "Establish implication",
  ],
  JOURNEY: [
    "Join reality",
    "Open contradiction",
    "Undermine old",
    "Reveal mechanism",
    "Name category",
    "Establish possibility",
    "Yield decision",
  ],
  ASSET: [
    "Assign job",
    "Source from reality",
    "Structure comparison",
    "Express at lengths",
    "Test",
  ],
  SPINE: [
    "Start reality",
    "Produce contradiction",
    "Install mechanism",
    "Name new path",
    "Enable decision",
  ],
  SPEAK: [
    "State reality",
    "Present contradiction",
    "Explain mechanism",
    "Advance frame",
    "Keep decision clear",
  ],
  SIGNAL: [
    "Separate spoken/visible",
    "Identify anchor",
    "Give slide job",
    "Narrow info",
    "Apply design language",
    "Link to argument",
  ],
  INSTALL: [
    "Identify installed outcome",
    "Name transformation contrast",
    "Specify mechanism",
    "Translate into stages",
    "Assign support",
    "Lay out delivery",
    "Link investment to alternatives",
  ],
  TESTED: [
    "Table-read",
    "Explain without slides",
    "Stress-test",
    "Test audience",
    "Extract evidence",
    "Diagnose/revise",
  ],
  SIGNALS: [
    "Segment",
    "Instrument",
    "Gather language",
    "Name earliest break",
    "Alter one variable",
    "Learn full cycle",
    "Standardize",
  ],
  SCALE: [
    "Standardize core",
    "Create modules",
    "Adapt by format",
    "License delivery",
    "Expand evidence",
  ],
  RESULTS: [
    "Record transformation",
    "Establish baseline",
    "Study behavior",
    "Uncover constraint",
    "Link to mechanism",
    "Translate revisions",
    "Strengthen proof",
  ],
} as const;

export const JOURNEY_STAGES = [
  "join_reality",
  "open_contradiction",
  "undermine_old",
  "reveal_mechanism",
  "name_category",
  "establish_possibility",
  "yield_decision",
] as const;

export type JourneyStage = (typeof JOURNEY_STAGES)[number];

export const SPINE_SECTIONS = [
  "start_reality",
  "produce_contradiction",
  "install_mechanism",
  "name_new_path",
  "enable_decision",
] as const;

export type SpineSection = (typeof SPINE_SECTIONS)[number];

export const SKELETON_SECTIONS = [
  "Recognition",
  "Contradiction",
  "Mechanism",
  "New category",
  "Method",
  "Proof",
  "Decision",
  "Invitation",
] as const;

export type SkeletonSectionId = (typeof SKELETON_SECTIONS)[number];
