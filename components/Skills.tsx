"use client";

import { useLayoutEffect, useRef } from "react";
import { camera, smooth, stops } from "@/data/skillsSpace";
import { gsap, motion, sceneScrub } from "./motion";
import styles from "./Skills.module.css";

export default function Skills() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const section = root.current!;
    const mm = gsap.matchMedia();
    mm.add(motion + " and (min-height: 480px)", () => {
      const stage = section.querySelector("div")!;
      const panels = Array.from(
        section.querySelectorAll<HTMLElement>("[data-stop]"),
      );
      const path = section.querySelector("path")!;
      const spark = section.querySelector("g")!;
      const captions = panels.map((panel) => panel.querySelector("p"));
      const state = { time: 0, dx: 0, dy: 0 };
      let width = 0,
        height = 0;
      const measure = () => {
        width = stage.clientWidth;
        height = stage.clientHeight;
      };
      section.dataset.live = "true";
      measure();
      const end = stops.length - 1;
      let current = -1;
      let queued = false;
      function requestDraw() {
        if (queued) return;
        queued = true;
        gsap.ticker.add(draw);
      }
      function draw() {
        if (queued) gsap.ticker.remove(draw);
        queued = false;
        const { time, dx, dy } = state;
        const lens = camera(time, width < 720, dx, dy);
        // There is only one visible text plane, including on reverse scroll.
        const active = Math.min(end, Math.round(time));
        if (current !== active) {
          if (current >= 0) panels[current].style.opacity = "0";
          current = active;
        }
        const panel = panels[active];
        const i = active;
        const distance = time - i;
        const pose = lens.title(i);
        const away = smooth((Math.abs(distance) - 0.21) / 0.29);
        const side = i % 2 === 0 ? 1 : -1;
        const zoom = distance > 0 ? Math.min(1.65, pose.scale) : pose.scale;
        panel.style.opacity = String(1 - away);
        panel.style.transform = `translate3d(${width * pose.u}px,${height * pose.v}px,0) translate(-50%,-50%) perspective(1100px) rotateY(${side * away * 32}deg) rotateZ(${side * away * -5}deg) scale(${zoom})`;
        const tools = captions[i];
        if (tools) {
          const reveal = smooth((0.35 - Math.abs(distance)) / 0.2);
          tools.style.opacity = String(reveal);
          tools.style.transform = `translateY(${(1 - reveal) * 18}px)`;
        }
        const lead = lens.z + 0.26 + 0.05 * Math.sin(time * Math.PI * 2);
        let d = "";
        for (let i = 0; i <= 64; i++) {
          const t = lens.z - 0.68 + ((lead - lens.z + 0.68) * i) / 64;
          const { u, v } = lens.thread(t);
          d +=
            (i ? "L" : "M") +
            (width * u).toFixed(2) +
            " " +
            (height * v).toFixed(2);
        }
        path.setAttribute("d", d);
        const head = lens.thread(lead);
        spark.setAttribute(
          "transform",
          `translate(${head.u * width} ${head.v * height}) rotate(${time * 125})`,
        );
      }
      draw();
      gsap.to(state, {
        time: end,
        ease: "none",
        onUpdate: requestDraw,
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: sceneScrub(),
          onRefresh: () => {
            measure();
            requestDraw();
          },
        },
      });
      const panX = gsap.quickTo(state, "dx", {
        duration: 0.65,
        onUpdate: requestDraw,
      });
      const panY = gsap.quickTo(state, "dy", {
        duration: 0.65,
        onUpdate: requestDraw,
      });
      function move(e: PointerEvent) {
        if (e.pointerType !== "mouse" || width < 720) return;
        panX((e.clientX / width - 0.5) * 0.032);
        panY((e.clientY / height - 0.5) * 0.034);
      }
      function reset() {
        panX(0);
        panY(0);
      }
      stage.addEventListener("pointermove", move);
      stage.addEventListener("pointerleave", reset);
      return () => {
        gsap.ticker.remove(draw);
        stage.removeEventListener("pointermove", move);
        stage.removeEventListener("pointerleave", reset);
        delete section.dataset.live;
        panels.forEach((panel) => {
          panel.removeAttribute("style");
          panel.querySelector("p")?.removeAttribute("style");
        });
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <section
      ref={root}
      aria-labelledby="what-i-do-heading"
      className={styles.skills}
    >
      <div className={styles.stage}>
        <svg aria-hidden="true">
          <path
            fill="none"
            stroke="var(--pink)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <g stroke="var(--pink)" strokeWidth="5">
            <line x1="-12" x2="12" />
            <line y1="-10" y2="10" x1="-6" x2="6" />
            <line y1="10" y2="-10" x1="-6" x2="6" />
          </g>
        </svg>
        {stops.map(({ title, tools }, i) => (
          <div key={title[0]} data-stop className={styles.stop}>
            {i === 0 ? (
              <h2 id="what-i-do-heading">{title[0]}</h2>
            ) : (
              <>
                <h3>
                  {title[0]}
                  <br />
                  <em>{title[1]}</em>
                </h3>
                <p>
                  {tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
