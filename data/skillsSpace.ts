// One stop spans one unit along the camera's forward axis.
export const stops = [
  { title: ["What I do"], tools: [] },
  { title: ["Frontend", "development"], tools: ["HTML", "CSS", "TypeScript"] },
  { title: ["React &", "Next.js"], tools: ["Components", "App Router"] },
  {
    title: ["Full-stack", "development"],
    tools: ["Server rendering", "Form validation"],
  },
  { title: ["Creative", "coding"], tools: ["SVG", "GSAP", "ScrollTrigger"] },
  { title: ["APIs &", "data"], tools: ["Requests", "Typed responses"] },
  {
    title: ["Responsive", "interfaces"],
    tools: ["CSS Grid", "Fluid type", "Keyboard access"],
  },
];

export function smooth(t: number) {
  const u = Math.min(1, Math.max(0, t));
  return u * u * (3 - 2 * u);
}

// Coordinates are fractions of the view at unit distance. Both type and ink
// are projected through this lens, so their parallax stays in registration.
export function camera(time: number, compact: boolean, dx: number, dy: number) {
  const segment = Math.floor(time);
  const phase = time - segment;
  const z = segment + phase * 0.14 + 0.86 * smooth((phase - 0.18) / 0.64);
  const bend = (t: number) => Math.cos(t * Math.PI);
  const x = (compact ? 0.08 : 0.21) * bend(z) + dx;
  const y = 0.072 * Math.sin((z * Math.PI) / 2) + dy;
  function project(px: number, py: number, pz: number) {
    const scale = 1 / (1 + (pz - z) * 1.16);
    return { u: 0.5 + (px - x) * scale, v: 0.5 + (py - y) * scale, scale };
  }
  function title(i: number) {
    const offset = i === 0 ? 0 : compact ? 0.025 : 0.082;
    return project(
      (compact ? 0.08 : 0.21) * bend(i) - offset * bend(i),
      0.072 * Math.sin((i * Math.PI) / 2) - 0.045,
      i,
    );
  }
  function thread(t: number) {
    const angle = t * Math.PI;
    return project(
      0.47 * Math.sin(angle + 0.14),
      0.36 + 0.072 * Math.sin(angle / 2) + 0.054 * Math.sin(2 * angle + 0.35),
      t,
    );
  }
  return { z, project, title, thread };
}
