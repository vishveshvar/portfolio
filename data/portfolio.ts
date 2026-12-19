import type { Profile, Project } from "@/types/portfolio";

export const profile: Profile = {
  email: "vvishvashvar@gmail.com",
  experience: [],
  education: [],
  certifications: [],
};

export const projects: Project[] = [
  {
    featured: true,
    role: "Creative development",
    slug: "signal",
    title: "Signal Loop",
    category: "Interactive study",
    technologies: ["SVG", "Geometry"],
    cover: "wave",
    description: "How much depth can you get from a single flat ellipse?",
    caseStudy:
      "Repeat it around a shared center, then vary the angle between copies. The gaps become the highlights. Adjust the spread to turn a tight coil into a flower.",
  },
  {
    featured: true,
    role: "Creative development",
    slug: "press",
    title: "Type Press",
    category: "Interactive study",
    technologies: ["Variable type", "CSS"],
    cover: "type",
    description:
      "Fit a changing word into a fixed poster without breaking its rhythm.",
    caseStudy:
      "Each line shares the same width. The middle line runs backwards, and the weight control changes the balance of ink and empty space. Try your initials.",
  },
  {
    featured: true,
    role: "Creative development",
    slug: "index",
    title: "Vishveshvar",
    category: "Portfolio",
    technologies: ["Next.js", "React"],
    cover: "aster",
    description:
      "Give a developer’s name a recognizable companion across a whole site.",
    caseStudy:
      "A six-arm mark moves between flat ink and textured fur. The hero responds to a pointer or a key press. A transparent WebP keeps the texture without requiring a real-time 3D scene.",
  },
];

export const skills = [
  [
    "Frontend",
    "I turn interface designs into responsive, keyboard-friendly screens.",
  ],
  [
    "React",
    "Reusable components keep the project gallery and its controls in sync.",
  ],
  [
    "TypeScript",
    "Typed project records connect the work index to each case study.",
  ],
  [
    "Full-stack",
    "I connect interface state, validation and server-side rendering.",
  ],
  [
    "Next.js",
    "The App Router keeps static pages and interactive components together.",
  ],
  ["CSS", "Grid, fluid type and motion preferences adapt each composition."],
  [
    "Creative coding",
    "I use SVG and GSAP to turn geometry and scroll position into motion.",
  ],
];

export const statement = [
  "I build digital experiences where design meets engineering.",
  "I care about how things look, how they work, and how people feel when they use them.",
  "From expressive websites to practical software, I turn ideas into experiences worth interacting with.",
];

export const services = [
  {
    id: "web",
    title: "Creative websites",
    action: "Plan a website",
    description:
      "A launch page or portfolio that puts your work first, with custom typography, responsive layouts and motion that follows the story.",
  },
  {
    id: "ui",
    title: "Frontend engineering",
    action: "Discuss your interface",
    description:
      "I turn your designs into reusable React components. Your team gets a consistent interface with keyboard, loading and error states built in.",
  },
  {
    id: "app",
    title: "Full-stack web apps",
    action: "Outline an app",
    description:
      "A working web application that connects forms to your API and data. Visitors can correct mistakes and see exactly what happens after they submit.",
  },
  {
    id: "motion",
    title: "Motion & interaction",
    action: "Explore an interaction",
    description:
      "A scroll sequence, interactive illustration or product demo that lets people explore an idea, with touch controls and a reduced-motion version.",
  },
] as const;

export const stages = [
  [
    "Define",
    "What does a visitor need to decide?",
    "Start with the client’s question before choosing a layout.",
    "Map a short route from a work sample to a project inquiry.",
  ],
  [
    "Prototype",
    "Can visitors find the next project?",
    "Give the active piece more space than its neighbours.",
    "Try the arrows. Keep a preview of what comes next.",
  ],
  [
    "Build",
    "What belongs in a component?",
    "Keep project facts in one typed record.",
    "Reuse each record for the preview, index and case study.",
  ],
  [
    "Test",
    "What happens on a smaller screen?",
    "Switch viewport sizes to compare the reading order.",
    "Tab through the controls. A visible outline shows where you are.",
  ],
];
