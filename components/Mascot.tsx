"use client";

import { useRef, useState } from "react";
import styles from "./Hero.module.css";

export function Mascot({ children }: { children: React.ReactNode }) {
  const face = useRef<HTMLSpanElement>(null);
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      aria-label="Flip the asterisk"
      aria-pressed={flipped}
      className={styles.mascot}
      onPointerMove={(e) => {
        if (
          e.pointerType === "touch" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5;
        const y = (e.clientY - box.top) / box.height - 0.5;
        if (face.current)
          face.current.style.transform = `perspective(900px) rotateY(${x * 32}deg) rotateX(${-y * 32}deg) rotate(${x * 15}deg)`;
      }}
      onPointerLeave={() => face.current?.style.removeProperty("transform")}
      onClick={() => setFlipped((v) => !v)}
    >
      <span ref={face}>{children}</span>
      <svg viewBox="0 0 500 500" fill="none" aria-hidden="true">
        <path
          d="M397 100l20-31m-5 44 43-21m-37 38 25-1M59 363l-25 20m44-9-13 32"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M440 351q-1 42 31 50-36-2-50 32 3-36-30-47 37 2 49-35Z"
          fill="var(--pink)"
        />
      </svg>
    </button>
  );
}
