"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, motion, sceneScrub, ScrollTrigger } from "./motion";

// Batch every colour/depth into one path. Only the three planes move.
function populate(sky: SVGSVGElement) {
  const width = sky.clientWidth;
  const height = sky.clientHeight;
  const area = width * height;
  const density = Math.min(1.3, area / 1_300_000);
  const phone = width <= 700;
  const count = Math.round(Math.max(32, density * (phone ? 126 : 152)));
  let seed = 731;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function points(n: number, size: number, depth: number) {
    let d = "";
    for (let i = 0; i < Math.round(n); i++) {
      const x = Math.floor(random() * width);
      const y = Math.floor(random() * (height + depth));
      const s = size + (random() > 0.82 ? 0.6 : 0);
      d += `M${x} ${y}h${s}v${s}h-${s}Z`;
    }
    return d;
  }
  const shapes = [
    points(count, 1, 45),
    points(count * 0.19, 1.6, 115),
    points(count * 0.045, 1.8, 115),
    points(count * 0.025, 2.6, 210),
    points(count * 0.025, 2.6, 210),
  ];
  sky
    .querySelectorAll("path")
    .forEach((path, i) => path.setAttribute("d", shapes[i]));
}

export default function Atmosphere() {
  const field = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const sky = field.current!;
    populate(sky);
    let width = sky.clientWidth;
    let height = sky.clientHeight;
    const resize = new ResizeObserver(() => {
      // Keep positions stable while mobile browser chrome collapses.
      if (
        width === sky.clientWidth &&
        Math.abs(height - sky.clientHeight) < 120
      )
        return;
      width = sky.clientWidth;
      height = sky.clientHeight;
      populate(sky);
    });
    resize.observe(sky);
    const mm = gsap.matchMedia();
    mm.add(motion, () => {
      const scrub = (
        trigger: string,
        start = "top bottom",
        end = "bottom top",
      ) => ({ trigger, start, end, scrub: sceneScrub() });
      gsap.to(sky.querySelectorAll("g"), {
        y: (i) => -[45, 115, 210][i],
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: true },
      });
      gsap.fromTo(
        "#process",
        { clipPath: "circle(8% at 50% 0%)" },
        {
          clipPath: "circle(160% at 50% 0%)",
          scrollTrigger: scrub("#process", "top bottom", "top 40%"),
          ease: "none",
        },
      );
      gsap.fromTo(
        "#services h2 svg",
        { rotation: -95 },
        { rotation: 100, scrollTrigger: scrub("#services h2"), ease: "none" },
      );
      gsap.from("#contact h2 em", {
        xPercent: -30,
        rotation: -9,
        scrollTrigger: scrub("#contact", "top bottom", "top 50%"),
      });

      // ScrollTrigger handles viewport resize. Batch content reflows separately.
      const sizes = new WeakMap<Element, DOMRectReadOnly>();
      let timer = 0;
      const observer = new ResizeObserver((entries) => {
        let changed = false;
        for (const { target, contentRect } of entries) {
          const last = sizes.get(target);
          sizes.set(target, contentRect);
          if (
            last &&
            last.width === contentRect.width &&
            Math.abs(last.height - contentRect.height) > 0.5
          )
            changed = true;
        }
        if (changed) {
          clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(true), 120);
        }
      });
      document
        .querySelectorAll("main > header, main > section, footer")
        .forEach((el) => observer.observe(el));
      return () => {
        clearTimeout(timer);
        observer.disconnect();
      };
    });
    return () => {
      resize.disconnect();
      mm.revert();
    };
  }, []);
  return (
    <svg
      ref={field}
      aria-hidden="true"
      fill="var(--paper)"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100lvh",
        pointerEvents: "none",
        zIndex: -1,
      }}
    >
      <g>
        <path opacity=".26" />
      </g>
      <g>
        <path opacity=".43" />
        <path fill="var(--lime)" opacity=".44" />
      </g>
      <g>
        <path fill="var(--pink)" opacity=".72" />
        <path fill="var(--lime)" opacity=".64" />
      </g>
    </svg>
  );
}
