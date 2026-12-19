"use client";

import Image from "next/image";
import { gsap, motion, sceneScrub } from "./motion";
import { useLayoutEffect, useRef, useState } from "react";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";
import styles from "./Works.module.css";
import pixels from "./Pixels.module.css";

function Poster({
  project,
  spread = 3.4,
  word = "TYPE",
  weight = 900,
}: {
  project: Project;
  spread?: number;
  word?: string;
  weight?: number;
}) {
  const { cover } = project;
  if (cover === "wave")
    return (
      <svg className={styles.wave} viewBox="0 0 400 400" aria-hidden="true">
        {Array.from({ length: 76 }, (_, i) => (
          <ellipse
            key={i}
            cx="200"
            cy="142"
            rx="85"
            ry="125"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            transform={`rotate(${i * spread - 45} 200 200)`}
          />
        ))}
      </svg>
    );
  if (cover === "type")
    return (
      <svg
        className={styles.type}
        viewBox="0 0 400 400"
        aria-hidden="true"
        style={{ fontWeight: weight }}
      >
        {[0, 1, 2].map((i) => (
          <text
            key={i}
            textLength="391"
            lengthAdjust="spacingAndGlyphs"
            x="2"
            y={132 + i * 125}
            transform={i === 1 ? "translate(400) scale(-1 1)" : undefined}
          >
            {word.toUpperCase() || "TYPE"}
          </text>
        ))}
      </svg>
    );
  return (
    <Image
      src={cover === "aster" ? "/images/aster.webp" : cover}
      alt=""
      width={800}
      height={800}
      sizes="(max-width:700px) 85vw, 40vw"
      className={cover === "aster" ? styles.aster : styles.cover}
    />
  );
}

function Study({ project }: { project: Project }) {
  const [spread, setSpread] = useState(3.4);
  const [weight, setWeight] = useState(900);
  const [word, setWord] = useState("TYPE");
  return (
    <>
      <Poster {...{ project, spread, weight, word }} />
      <div className={styles.description}>
        <span className="label">{project.technologies.join(" / ")}</span>
        <h3 id="study-title">{project.title}</h3>
        <p>{project.description}</p>
        <p>{project.caseStudy}</p>
        {project.cover === "wave" && (
          <label>
            Spread
            <input
              type="range"
              min=".5"
              max="6"
              step=".05"
              value={spread}
              onChange={(e) => setSpread(+e.target.value)}
            />
          </label>
        )}
        {project.cover === "type" && (
          <>
            <label>
              Poster text
              <input
                maxLength={8}
                value={word}
                onChange={(e) => setWord(e.target.value)}
              />
            </label>
            <label>
              Weight
              <input
                type="range"
                min="100"
                max="900"
                value={weight}
                onChange={(e) => setWeight(+e.target.value)}
              />
            </label>
          </>
        )}
        <small className="label">{project.role}</small>
        {project.media?.map((item) => (
          <Image
            key={item.src}
            {...item}
            alt={item.alt}
            className={styles.media}
          />
        ))}
        {project.githubUrl && <a href={project.githubUrl}>GitHub ↗</a>}
        {project.url && (
          <a href={project.url} className="action">
            Visit project ↗
          </a>
        )}
      </div>
    </>
  );
}

const featured = projects.filter((p) => p.featured);
const number = (i: number) => String(i + 1).padStart(2, "0");

export default function Works() {
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Project>();
  const [active, setActive] = useState(0);
  const nearest = useRef(0);
  useLayoutEffect(() => {
    const root = section.current!;
    const mm = gsap.matchMedia();
    mm.add(motion, () => {
      const prints = root.querySelectorAll("[data-print]");
      gsap.fromTo(
        prints,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          clearProps: "clipPath",
          stagger: 0.1,
          duration: 0.85,
          ease: "power4.out",
          scrollTrigger: { trigger: root, start: "top 72%" },
        },
      );
    });
    mm.add(motion + " and (min-width: 960px) and (min-height: 600px)", () => {
      const strip = root.querySelector<HTMLElement>("[data-strip]")!;
      const excess = () => strip.offsetWidth - root.clientWidth;
      const travel = () => Math.max(innerWidth * 0.13, excess() / 2);
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: sceneScrub(),
          invalidateOnRefresh: true,
        },
      });
      timeline
        .fromTo(
          root.querySelector("h2"),
          { x: () => innerWidth * 0.15 },
          { x: () => innerWidth * -0.55 },
          0,
        )
        .fromTo(
          strip,
          { x: () => -excess() / 2 - travel() },
          { x: () => travel() - excess() / 2 },
          0,
        )
        .fromTo(
          strip.querySelectorAll("[data-art]"),
          { scale: 1.22 },
          { scale: 1 },
          0,
        )
        .fromTo(
          strip.querySelectorAll("button:nth-child(odd)"),
          { yPercent: 5 },
          { yPercent: -6 },
          0,
        );
    });
    return () => mm.revert();
  }, []);
  function open(project?: Project) {
    setSelected(project);
    const modal = dialog.current!;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    modal.querySelector("button")?.focus({ preventScroll: true });
  }
  function step(direction: number) {
    const next = Math.max(0, Math.min(active + direction, featured.length - 1));
    section.current
      ?.querySelectorAll<HTMLElement>("[data-print]")
      [next]?.scrollIntoView({ block: "nearest", inline: "center" });
  }
  return (
    <>
      <section ref={section} className={styles.works} id="work">
        <div className={styles.stage}>
          <h2>Selected work</h2>
          <div
            className={styles.rail}
            data-strip
            onScroll={(e) => {
              const row = e.currentTarget;
              // Snap layout uses equal-width prints. Read only the first stride.
              const first = row.children[0] as HTMLElement;
              const second = row.children[1] as HTMLElement;
              if (!second) return;
              const stride = second.offsetLeft - first.offsetLeft;
              if (!stride) return;
              const centre = row.scrollLeft + row.clientWidth / 2;
              const next = gsap.utils.clamp(
                0,
                row.childElementCount - 1,
                Math.round(
                  (centre - first.offsetLeft - first.offsetWidth / 2) / stride,
                ),
              );
              if (next !== nearest.current) {
                nearest.current = next;
                setActive(next);
              }
            }}
          >
            {featured.map((p, i) => (
              <button
                key={p.slug}
                data-print
                aria-haspopup="dialog"
                onClick={() => open(p)}
                onFocus={(e) => {
                  if (!e.target.matches(":focus-visible")) return;
                  const box = e.target.getBoundingClientRect();
                  const root = section.current!;
                  if (
                    root.offsetHeight > innerHeight * 1.5 &&
                    getComputedStyle(root.firstElementChild!).position ===
                      "sticky" &&
                    (box.left < 0 || box.right > innerWidth)
                  ) {
                    window.scrollTo({
                      top:
                        scrollY +
                        root.getBoundingClientRect().top +
                        (root.offsetHeight - innerHeight) *
                          (1 - i / Math.max(1, featured.length - 1)),
                      behavior: "instant",
                    });
                  }
                }}
              >
                <span className={styles.window}>
                  <span data-art>
                    <Poster project={p} />
                  </span>
                  <small className="label">
                    {number(projects.indexOf(p))} / {p.category}
                  </small>
                  <strong>{p.title} ↗</strong>
                </span>
              </button>
            ))}
          </div>
          <div className={styles.controls}>
            <button
              className={styles.all}
              onClick={() => open()}
              aria-haspopup="dialog"
            >
              View all work ↗
            </button>
            <button
              disabled={!active}
              onClick={() => step(-1)}
              aria-label="Previous work"
            >
              <span className={pixels.previous} aria-hidden="true" />
            </button>
            <button
              disabled={active >= featured.length - 1}
              onClick={() => step(1)}
              aria-label="Next work"
            >
              <span className={pixels.next} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-labelledby="study-title"
        onClose={() => setSelected(undefined)}
      >
        <button
          className={styles.close}
          onClick={() => dialog.current?.close()}
          aria-label="Close"
        >
          ×
        </button>
        {selected ? (
          <>
            <Study key={selected.slug} project={selected} />
            <button className={styles.back} onClick={() => open()}>
              ← All work
            </button>
          </>
        ) : (
          <div className={styles.index}>
            <h3 id="study-title">All work</h3>
            {projects.map((p, i) => (
              <button key={p.slug} onClick={() => open(p)}>
                <small className="label">{number(i)}</small>
                {p.title} <span>↗</span>
              </button>
            ))}
          </div>
        )}
      </dialog>
    </>
  );
}
