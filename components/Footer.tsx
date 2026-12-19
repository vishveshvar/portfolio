"use client";

import {
  useLayoutEffect,
  useRef,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import { gsap, motion } from "./motion";
import { Arrow } from "./Hero";
import styles from "./Footer.module.css";

const stickers = [
  "Undo",
  "Smiley",
  "Code",
  "Pixel spark",
  "Ship it",
  "Vishveshvar",
];

// Square transparent canvases leave room for each die-cut silhouette to turn.
function Decal({ index }: { index: number }) {
  if (index === 5)
    return (
      <Image
        src="/images/stickers/vishveshvar-sticker.webp"
        alt=""
        width={1120}
        height={1400}
        unoptimized
        draggable={false}
      />
    );
  const ink = "var(--ink)",
    pink = "var(--pink)",
    paper = "var(--paper)",
    lime = "var(--lime)";
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" fill={ink}>
      {index === 0 && (
        <>
          <rect x="9" y="46" width="182" height="111" rx="22" fill={paper} />
          <rect
            x="15"
            y="51"
            width="170"
            height="95"
            rx="18"
            fill={pink}
            stroke={ink}
            strokeWidth="4"
          />
          <path
            d="M60 75H38M48 65 38 75 48 85M60 75Q78 75 75 91H58"
            stroke={ink}
            strokeWidth="6"
            fill="none"
          />
          <path
            d="M92 71h67m-43 10h43"
            stroke={paper}
            strokeWidth="4"
            opacity=".8"
          />
          <text x="99" y="128" fontSize="45">
            CTRL+Z
          </text>
        </>
      )}
      {index === 1 && (
        <>
          <circle
            cx="100"
            cy="100"
            r="89"
            fill={lime}
            stroke={paper}
            strokeWidth="7"
          />
          <path
            d="M47 113Q99 184 153 113"
            stroke={ink}
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse
            cx="78"
            cy="76"
            rx="12"
            ry="29"
            transform="rotate(13 78 76)"
          />
          <ellipse
            cx="124"
            cy="76"
            rx="12"
            ry="29"
            transform="rotate(13 124 76)"
          />
        </>
      )}
      {index === 2 && (
        <>
          <ellipse
            cx="100"
            cy="100"
            rx="94"
            ry="65"
            stroke={paper}
            strokeWidth="7"
          />
          <path
            d="M70 74 39 100 70 126M130 74 161 100 130 126"
            stroke={paper}
            strokeWidth="14"
            fill="none"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="83"
            ry="54"
            stroke={paper}
            fill="none"
            opacity=".5"
            strokeWidth="2"
          />
          <path d="M114 60 86 140" stroke={lime} strokeWidth="14" />
        </>
      )}
      {index === 3 && (
        <>
          <path
            d="M86 10H114V47H131V69H153V86H190V114H153V131H131V153H114V190H86V153H69V131H47V114H10V86H47V69H69V47H86Z"
            fill={pink}
            stroke={paper}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path d="M90 99H110M100 89V109" stroke={ink} strokeWidth="8" />
        </>
      )}
      {index === 4 && (
        <>
          <path
            d="M16 53H184L168 100 184 147H16L32 100Z"
            fill={lime}
            stroke={paper}
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <path
            d="M40 66h120M40 134h120"
            fill="none"
            stroke={ink}
            strokeWidth="3"
          />
          <text
            x="100"
            y="116"
            fontSize="43"
            transform="skewX(-8) translate(14)"
          >
            SHIP IT
          </text>
        </>
      )}
    </svg>
  );
}

function Playground() {
  const drag = useRef<{
    id: number;
    originX: number;
    originY: number;
    x: number;
    y: number;
    width: number;
    height: number;
    radius: number;
    dx: number;
    dy: number;
    vx: number;
    vy: number;
    time: number;
    moved: boolean;
  } | null>(null);
  const z = useRef(1);
  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function start(e: PointerEvent<HTMLButtonElement>) {
    if (drag.current || !e.isPrimary || e.button !== 0) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const field = el.parentElement!.getBoundingClientRect();
    // Interrupt a glide at the visible centre, even on a fast re-grab.
    el.getAnimations().forEach((animation) => animation.cancel());
    const x = rect.left + rect.width / 2 - field.left;
    const y = rect.top + rect.height / 2 - field.top;
    el.style.setProperty("--x", (x / field.width) * 100 + "%");
    el.style.setProperty("--y", (y / field.height) * 100 + "%");
    drag.current = {
      id: e.pointerId,
      originX: e.clientX,
      originY: e.clientY,
      x,
      y,
      width: field.width,
      height: field.height,
      radius: rect.width * 0.54,
      dx: 0,
      dy: 0,
      vx: 0,
      vy: 0,
      time: e.timeStamp,
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
    delete el.dataset.dragged;
    el.dataset.grab = "true";
    el.style.zIndex = String(++z.current);
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    const p = drag.current;
    if (!p || e.pointerId !== p.id) return;
    const dx = e.clientX - p.originX;
    const dy = e.clientY - p.originY;
    if (!p.moved && Math.hypot(dx, dy) < 4) return;
    p.moved = true;
    const dt = Math.max(8, e.timeStamp - p.time);
    const x = gsap.utils.clamp(p.radius - p.x, p.width - p.radius - p.x, dx);
    const y = gsap.utils.clamp(p.radius - p.y, p.height - p.radius - p.y, dy);
    p.vx = p.vx * 0.55 + ((x - p.dx) / dt) * 0.45;
    p.vy = p.vy * 0.55 + ((y - p.dy) / dt) * 0.45;
    p.dx = x;
    p.dy = y;
    p.time = e.timeStamp;
    const el = e.currentTarget;
    el.style.transform = `translate3d(${x}px,${y}px,0)`;
    el.style.setProperty("--lean", gsap.utils.clamp(-9, 9, p.vx * 7) + "deg");
  }
  function end(e: PointerEvent<HTMLButtonElement>) {
    const p = drag.current;
    if (!p || e.pointerId !== p.id) return;
    drag.current = null;
    const el = e.currentTarget;
    delete el.dataset.grab;
    el.style.removeProperty("--lean");
    if (!p.moved) return;
    el.dataset.dragged = "true";
    const glide =
      e.type === "pointerup" && !reduced() && e.timeStamp - p.time < 80;
    const coast = (v: number) =>
      glide ? gsap.utils.clamp(-32, 32, v * 48) : 0;
    const x = p.x + p.dx,
      y = p.y + p.dy;
    const left = gsap.utils.clamp(
      p.radius,
      p.width - p.radius,
      x + coast(p.vx),
    );
    const top = gsap.utils.clamp(
      p.radius,
      p.height - p.radius,
      y + coast(p.vy),
    );
    el.style.transform = "";
    el.style.setProperty("--x", (left / p.width) * 100 + "%");
    el.style.setProperty("--y", (top / p.height) * 100 + "%");
    if (glide)
      el.animate(
        [
          { transform: `translate(${x - left}px,${y - top}px)` },
          { transform: "translate(0,0)" },
        ],
        { duration: 230, easing: "cubic-bezier(.18,.75,.25,1)" },
      );
  }
  function nudge(e: KeyboardEvent<HTMLButtonElement>) {
    const step = e.shiftKey ? 32 : 12;
    const x = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
    const y = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
    if (!x && !y) return;
    e.preventDefault();
    const el = e.currentTarget;
    const field = el.parentElement!;
    el.style.setProperty(
      "--x",
      ((el.offsetLeft + x) / field.clientWidth) * 100 + "%",
    );
    el.style.setProperty(
      "--y",
      ((el.offsetTop + y) / field.clientHeight) * 100 + "%",
    );
    el.style.zIndex = String(++z.current);
  }
  return (
    <div
      className={styles.field}
      role="group"
      aria-label="Sticker playground"
      aria-describedby="sticker-instructions"
    >
      <span id="sticker-instructions" className={styles.srOnly}>
        Drag the stickers or use arrow keys to move. Press Shift with arrow keys
        for larger steps, or activate a sticker to turn it.
      </span>
      {stickers.map((name, i) => (
        <button
          key={name}
          type="button"
          aria-label={
            name + " sticker. Drag or use arrow keys to move. Press to turn."
          }
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onLostPointerCapture={end}
          onPointerCancel={end}
          onKeyDown={nudge}
          onClick={(e) => {
            const el = e.currentTarget;
            if (e.detail && el.dataset.dragged) return;
            el.toggleAttribute("data-turn");
            el.style.zIndex = String(++z.current);
          }}
        >
          <span>
            <Decal index={i} />
          </span>
        </button>
      ))}
    </div>
  );
}

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    const field = el.querySelector<HTMLElement>("div[role=group]")!;
    mm.add(motion, () => {
      gsap.from(field.querySelectorAll("button span"), {
        yPercent: (i) => (i % 2 ? 10 : -9),
        rotation: (i) => (i === 5 ? -12 : i % 2 ? 7 : -6),
        scale: (i) => (i === 5 ? 0.83 : 0.94),
        stagger: 0.042,
        ease: "back.out(1.1)",
        duration: 0.48,
        scrollTrigger: { trigger: field, start: "top 92%", once: true },
      });
      const name = el.querySelector("p")!;
      gsap.from(name.querySelectorAll("span"), {
        yPercent: 115,
        stagger: 0.035,
        duration: 0.7,
        ease: "power4.out",
        scrollTrigger: { trigger: name, start: "top 98%", once: true },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <footer className={styles.footer} ref={root}>
      <div className={styles.invite}>
        <h2>
          That’s enough
          <br />
          scrolling.{" "}
          <em>
            Let’s
            <br />
            build something.
          </em>
        </h2>
        <a href="#contact" className="action">
          Let’s talk <Arrow />
        </a>
      </div>
      <div className={styles.links}>
        {profile.email && (
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        )}
        <nav aria-label="Footer">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#services">Services</a>
          {profile.resume && (
            <a href={profile.resume} download>
              Résumé ↓
            </a>
          )}
        </nav>
        <a href="#top">Back to top ↑</a>
      </div>
      <Playground />
      <div className={styles.credit}>
        <small className="label">© Vishveshvar</small>
      </div>
      <p role="img" aria-label="Vishveshvar" className={styles.word}>
        {["VISH", "VESHVAR"].map((part) => (
          <b key={part} aria-hidden="true">
            {[...part].map((letter, i) => (
              <span key={i}>
                <i>{letter}</i>
              </span>
            ))}
          </b>
        ))}
      </p>
    </footer>
  );
}
