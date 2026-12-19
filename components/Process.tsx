"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { PROCESS_STAGES } from "@/data/processStudio";
import ProjectStudio from "./ProjectStudio";
import styles from "./Process.module.css";

export default function Process() {
  const [active, setActive] = useState(0);
  const nav = useRef<HTMLDivElement>(null);
  const stage = PROCESS_STAGES[active];
  useLayoutEffect(() => {
    const bar = nav.current!;
    const buttons = bar.querySelectorAll("button");
    const place = () => {
      const button = buttons[active];
      bar.style.setProperty("--left", button.offsetLeft + "px");
      bar.style.setProperty("--size", button.offsetWidth + "px");
    };
    place();
    const resize = new ResizeObserver(place);
    buttons.forEach((b) => resize.observe(b));
    resize.observe(bar);
    return () => resize.disconnect();
  }, [active]);
  return (
    <section
      id="process"
      className={styles.process}
      aria-labelledby="how-i-build-heading"
    >
      <h2 id="how-i-build-heading">How I build</h2>
      <div
        ref={nav}
        className={styles.steps}
        role="group"
        aria-label="Development stage"
        onKeyDown={(e) => {
          const count = PROCESS_STAGES.length;
          const buttons = Array.from(
            e.currentTarget.querySelectorAll("button"),
          );
          const focused = buttons.findIndex((button) => button === e.target);
          const next = (
            {
              ArrowRight: (focused + 1) % count,
              ArrowLeft: (focused + count - 1) % count,
              Home: 0,
              End: count - 1,
            } as Record<string, number>
          )[e.key];
          if (next === undefined) return;
          e.preventDefault();
          setActive(next);
          buttons[next].focus();
        }}
      >
        {PROCESS_STAGES.map(({ key, label }, i) => (
          <button
            type="button"
            key={key}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.board}>
        <div className={styles.objects} aria-hidden="true">
          {PROCESS_STAGES.map(({ key }) => (
            <Image
              key={key}
              alt=""
              width={256}
              height={256}
              src={`/images/process/${key}.webp`}
              unoptimized
              data-current={key === stage.key}
            />
          ))}
        </div>
        <ProjectStudio stage={stage.key} />
        {[0, 1].map((side) => (
          <aside key={side} className={side ? styles.right : styles.left}>
            <svg
              key={stage.key}
              aria-hidden="true"
              viewBox="0 0 100 50"
              fill="none"
            >
              <path
                d="M1 9 Q55 -4 92 40 M77 38L93 41 89 25"
                pathLength="1"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </svg>
            {PROCESS_STAGES.map(({ key, notes }) => (
              <p key={key} aria-hidden={key !== stage.key}>
                {notes[side]}
              </p>
            ))}
          </aside>
        ))}
      </div>
    </section>
  );
}
