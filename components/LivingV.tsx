"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, motion } from "./motion";

const plate = "/images/hero/living-v.webp";

// Ball centres in the 1254-square master. The two chutes have separate
// returns. Each visible window ends inside a solid part of the sculpture.
const tracks = [
  {
    curve: "M113 284 C222 281 379 302 436 375 S405 449 280 490",
    // The larger phone marbles ride higher and start deeper behind the masks.
    phoneCurve: "M96 277 C222 273 379 294 432 367 S405 441 260 485",
    window:
      "M155 245H454L479 454H468Q453 354 314 379L249 379V312H155Z M314 454Q372 416 420 429L437 466L375 492L314 462Z",
  },
  {
    curve:
      "M1000 389 C950 401 830 429 867 487 S959 545 940 623 C921 695 700 667 734 784 C775 842 679 850 576 836 Q453 814 308 756",
    phoneCurve:
      "M1010 378 C944 394 829 422 864 478 S948 539 931 613 C914 687 696 658 732 770 C753 835 679 842 576 828 Q453 806 287 740",
    // Keep the arcade, bridge rails, columns and spiral landing in front.
    window:
      "M945 362V451H954V485L822 477V484L954 492V521L832 514V524L924 531L954 584V670L794 754L783 885H414L404 772L352 745H681V630H887V549L815 515V362Z",
  },
];

const marbles = [
  { lane: 0, offset: 0.34 },
  { lane: 1, offset: 0.38 },
  { lane: 1, offset: 0.88 },
];

export default function LivingV() {
  const [ready, setReady] = useState(false);
  const rig = useRef<SVGGElement>(null);

  useEffect(() => {
    // A cached SVG image can finish loading before hydration.
    const image = new Image();
    image.onload = () => setReady(true);
    image.src = plate;
    return () => {
      image.onload = null;
    };
  }, []);

  useEffect(() => {
    const root = rig.current;
    if (!ready || !root) return;
    const routes = Array.from(
      root.querySelectorAll<SVGPathElement>("[data-route]"),
    );
    const balls = Array.from(root.querySelectorAll<SVGGElement>("[data-ball]"));
    const phone = window.matchMedia("(max-width: 700px)");
    // Sample each rail once per layout. Interpolate without SVG geometry
    // reads between transform writes during animation.
    const steps = 160;
    let samples: DOMPoint[][];
    const clock = { phase: 0 };
    function draw() {
      balls.forEach((ball, i) => {
        const { lane, offset } = marbles[i];
        const t = (clock.phase + offset) % 1;
        const travel = t - Math.sin(2 * Math.PI * t) * 0.034;
        const position = travel * steps;
        const index = Math.min(steps - 1, Math.floor(position));
        const a = samples[lane][index];
        const b = samples[lane][index + 1];
        const x = a.x + (b.x - a.x) * (position - index);
        const y = a.y + (b.y - a.y) * (position - index);
        const scale = lane
          ? 0.85 + 0.28 * travel
          : 0.96 + 0.12 * Math.sin(t * Math.PI * 2);
        // Compensate for the condensed letter so phone marbles stay round.
        const size = phone.matches ? 1.35 * (0.65 + 0.35 * scale) : scale;
        const width = phone.matches ? size * (0.112 / 0.094) : size;
        ball.setAttribute(
          "transform",
          `translate(${x} ${y}) scale(${width} ${size})`,
        );
      });
    }
    function fitTracks() {
      samples = routes.map((route, i) => {
        const { curve, phoneCurve } = tracks[i];
        route.setAttribute("d", phone.matches ? phoneCurve : curve);
        const length = route.getTotalLength();
        return Array.from({ length: steps + 1 }, (_, i) =>
          route.getPointAtLength((length * i) / steps),
        );
      });
      draw();
    }
    fitTracks();
    phone.addEventListener("change", fitTracks);
    const media = gsap.matchMedia();
    media.add(motion, () => {
      const loop = gsap.to(clock, {
        phase: 1,
        ease: "none",
        duration: 5.4,
        repeat: -1,
        paused: true,
        onUpdate: draw,
      });
      let visible = false;
      const sync = () => loop.paused(!visible || document.hidden);
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      observer.observe(root);
      document.addEventListener("visibilitychange", sync);
      const speed = (event: PointerEvent) => {
        if (event.pointerType === "mouse") {
          gsap.to(loop, {
            timeScale: event.type === "pointerenter" ? 1.65 : 1,
            duration: 0.38,
            overwrite: true,
          });
        }
      };
      root.addEventListener("pointerenter", speed);
      root.addEventListener("pointerleave", speed);
      return () => {
        observer.disconnect();
        document.removeEventListener("visibilitychange", sync);
        root.removeEventListener("pointerenter", speed);
        root.removeEventListener("pointerleave", speed);
        gsap.killTweensOf(loop);
        clock.phase = 0;
        draw();
      };
    });
    return () => {
      phone.removeEventListener("change", fitTracks);
      media.revert();
    };
  }, [ready]);

  return (
    <g data-line="">
      <text x="-3" y="119" textLength="340" lengthAdjust="spacingAndGlyphs">
        <tspan fill={ready ? "transparent" : "currentColor"}>V</tspan>ISH
      </text>
      {ready && (
        <g
          ref={rig}
          data-sculpture=""
          transform="translate(-6 -9) scale(.089 .11)"
        >
          <image
            href={plate}
            width="1254"
            height="1254"
            onError={() => setReady(false)}
          />
          <defs>
            <linearGradient id="v-chrome" x2="15%" y2="100%">
              <stop stopColor="#fff" />
              <stop offset=".37" stopColor="#a3a2b4" />
              <stop offset=".46" stopColor="#191622" />
              <stop offset=".72" stopColor="#322635" />
              <stop offset=".85" stopColor="#ff83c9" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            {tracks.map(({ curve, window }, i) => (
              <g key={i}>
                <path data-route="" d={curve} />
                <clipPath id={`v-window-${i}`}>
                  <path d={window} />
                </clipPath>
              </g>
            ))}
            <g id="v-marble">
              <ellipse cy="23" rx="25" ry="7" fill="#63002d" opacity=".58" />
              <circle
                r="26"
                fill="url(#v-chrome)"
                stroke="#251421"
                strokeWidth="3"
              />
              <circle r="23" fill="none" stroke="#fff9d9" strokeWidth="2" />
              <path
                fill="white"
                d="M-17 -14H-11V-19H1V-7H-6V-2H-17Z M12 2H18V10H12Z"
              />
            </g>
          </defs>
          {marbles.map(({ lane }, i) => (
            <g key={i} clipPath={`url(#v-window-${lane})`}>
              <g data-ball="">
                <use href="#v-marble" />
              </g>
            </g>
          ))}
        </g>
      )}
    </g>
  );
}
