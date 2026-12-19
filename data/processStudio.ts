export const product = {
  name: "Type Press",
  brief: "Make a poster from…",
  prompts: [
    { label: "One word", seed: "TYPE" },
    { label: "Initials", seed: "VV" },
  ],
  layouts: ["Stacked", "Mirrored"],
};

export const PROCESS_STAGES = [
  {
    key: "define",
    label: "Define",
    notes: [
      "Start with the one thing a visitor wants to make.",
      "Pick a brief. It sets the starting text for the poster.",
    ],
  },
  {
    key: "prototype",
    label: "Prototype",
    notes: [
      "Try both layouts before adding colour.",
      "Flip the middle line to change the rhythm.",
    ],
  },
  {
    key: "build",
    label: "Build",
    notes: [
      "Edit the text once to update all three lines.",
      "The weight slider changes the ink without shifting the edges.",
    ],
  },
  {
    key: "test",
    label: "Test",
    notes: [
      "Toggle the width to see the controls reflow.",
      "Try Tab and the arrow keys, or clear the text to check the error.",
    ],
  },
] as const;

export type StageKey = (typeof PROCESS_STAGES)[number]["key"];
