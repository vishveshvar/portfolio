import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, Flip);

export { gsap, ScrollTrigger, Flip };
export const motion = "(prefers-reduced-motion: no-preference)";

// Native scroll owns position. Only the scene artwork interpolates.
export function sceneScrub() {
  return window.matchMedia("(pointer: coarse), (max-width: 700px)").matches
    ? 0.14
    : 0.22;
}
