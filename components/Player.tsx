"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, motion, sceneScrub } from "./motion";
import { createPortrait, type Expression } from "./portraitRig";
import { bindPlayerTouch } from "./playerTouch";
import styles from "./Hero.module.css";

const motes = [
  [14, 26],
  [85, 11],
  [94, 41],
  [6, 68],
  [79, 72],
  [27, 54],
  [53, 12],
  [69, 55],
];
const timings = { half: 45, closed: 85, wink: 325, rest: 3800 };

// One stepped silhouette clips the entire portrait, including the expression layer.
function blocks(amount: number) {
  if (amount >= 1) return "none";
  const columns = 24;
  const points = ["0% 100%"];
  for (let i = 0; i < columns; i++) {
    const delay = ((i * 13 + i * i * 7) % 23) / 80;
    const y = Math.min(
      100,
      Math.max(0, Math.round((1 - amount * 1.3 + delay) * 32) * 3.125),
    );
    points.push(
      `${(100 * i) / columns}% ${y}%`,
      `${(100 * (i + 1)) / columns}% ${y}%`,
    );
  }
  return `polygon(${points.join(",")},100% 100%)`;
}

export default function Player() {
  const root = useRef<HTMLDivElement>(null);
  const [celebrating, celebrate] = useState(false);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const field = root.current!;
    const hero = field.closest("section")!;
    const button = field.querySelector("button")!;
    const sprite = field.querySelector<HTMLElement>("[data-sprite]")!;
    const star = field.querySelector<SVGSVGElement>("[data-star]")!;
    const work = hero.querySelector<HTMLAnchorElement>('a[href="#work"]')!;
    const mm = gsap.matchMedia();
    let introduced = false;
    mm.add({ motion, phone: "(max-width: 700px)" }, (context) => {
      if (!context.conditions?.motion) return;
      const phone = Boolean(context.conditions.phone);
      const canvas = field.querySelector("canvas")!;
      const source = field.querySelector("img")!;
      const atlas = new window.Image();
      atlas.src = "/images/hero-character/expressions.png";
      const pose = { turn: 0, pitch: 0, wind: 0, nod: 0, guide: 0 };
      const finger = { weight: 0, x: 0, y: 0 };
      const pressure = gsap.quickTo(finger, "weight", {
        duration: 0.24,
        ease: "power2.out",
      });
      const followX = gsap.quickTo(finger, "x", { duration: 0.18 });
      const followY = gsap.quickTo(finger, "y", { duration: 0.2 });
      let expression: Expression = "neutral";
      let look: Expression = "neutral";
      let paint: ReturnType<typeof createPortrait> | undefined;
      let alive = true;
      let inView = false;
      let dissolved = false;
      let clock = 0;
      let last = 0;
      function draw() {
        if (!paint) return;
        const phase = clock * 1.44 + 0.19 * Math.sin(clock * 0.93);
        const breath = (1 - Math.cos(phase)) * 0.5;
        const sway = Math.sin(phase - 0.58) + 0.38 * Math.sin(clock * 2.4);
        const guide = pose.guide * (1 - finger.weight);
        const gaze = guide > 0.24 ? "left" : look;
        paint(
          expression === "neutral" ? gaze : expression,
          pose.turn * (1 - pose.guide) -
            guide +
            finger.x * finger.weight +
            0.18 * Math.sin(clock * 0.83),
          pose.pitch * (1 - pose.guide) + guide + finger.y * finger.weight,
          breath,
          sway,
          pose.nod,
          pose.wind - finger.x * finger.weight * 0.7,
        );
      }
      function animate() {
        if (!alive || !inView || dissolved || document.hidden || !paint) return;
        const now = performance.now();
        const engaged =
          finger.weight > 0.05 ||
          pose.guide > 0 ||
          nod.isActive() ||
          turn.tween.isActive() ||
          pitch.tween.isActive();
        if (now - last < 1000 / (engaged ? 30 : 16) - 1) return;
        clock += Math.min(100, now - last) / 1000;
        last = now;
        draw();
      }
      Promise.all([source.decode(), atlas.decode()])
        .then(() => {
          if (!alive) return;
          paint = createPortrait(canvas, source, atlas);
          draw();
          sprite.dataset.ready = "true";
          if (inView && !dissolved && !document.hidden)
            gsap.ticker.add(animate);
        })
        .catch(() => {
          /* Leave the server-rendered PNG visible if decoding fails. */
        });
      const show = (value: Expression) => {
        expression = value;
        draw();
      };
      const aim = (value: Expression) => {
        if (look !== value) {
          look = value;
          draw();
        }
      };
      const turn = gsap.quickTo(pose, "turn", {
        duration: 0.55,
        ease: "power3.out",
      });
      const pitch = gsap.quickTo(pose, "pitch", {
        duration: 0.44,
        ease: "power2.out",
      });
      const nod = gsap
        .timeline({ paused: true })
        .to(pose, { nod: 1, duration: 0.16, ease: "power2.inOut" })
        .to(pose, { nod: -0.55, duration: 0.2, ease: "power2.out" })
        .to(pose, { nod: 0, duration: 0.28, ease: "sine.inOut" });
      const arrow = hero.querySelector("h1 svg > path")!;
      nod
        .to(arrow, { x: 5, y: 4, duration: 0.15, ease: "power2.out" }, 0)
        .to(arrow, { x: 0, y: 0, duration: 0.32, ease: "power3.out" }, 0.15);
      let timer = 0;
      let finish = 0;
      const after = (ms: number, fn: () => void) => {
        timer = window.setTimeout(fn, ms);
      };
      const schedule = () =>
        after(timings.rest + Math.random() * 2400, () => {
          show("half");
          after(timings.half, () => {
            show("closed");
            after(timings.closed, () => {
              show("half");
              after(timings.half, () => {
                show("neutral");
                schedule();
              });
            });
          });
        });
      const stop = () => {
        gsap.ticker.remove(animate);
        nod.pause(0);
        clearTimeout(timer);
        clearTimeout(finish);
        show("neutral");
        aim("neutral");
        celebrate(false);
      };
      function sync() {
        stop();
        const live = inView && !dissolved && !document.hidden;
        setVisible(live);
        if (live) {
          schedule();
          if (paint) gsap.ticker.add(animate);
        }
      }
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      });
      observer.observe(field);
      document.addEventListener("visibilitychange", sync);

      const lean = gsap.quickTo(star, "xPercent", {
        duration: 0.52,
        ease: "power3.out",
      });
      function follow(e: PointerEvent) {
        if (e.pointerType !== "mouse" || innerWidth <= 700) return;
        if (work.contains(e.target as Node)) {
          focus();
          return;
        }
        const box = button.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.47;
        turn(gsap.utils.clamp(-1, 1, x * 2));
        pitch(
          gsap.utils.clamp(
            -1,
            1,
            ((e.clientY - box.top) / box.height - 0.28) * 2,
          ),
        );
        aim(x < -0.11 ? "left" : x > 0.12 ? "right" : "neutral");
        lean(Math.max(-1, Math.min(1, x * 2)) * -3);
      }
      function reset(event?: Event) {
        if (event instanceof PointerEvent && event.pointerType !== "mouse")
          return;
        aim("neutral");
        lean(0);
        turn(0);
        pitch(0);
      }
      function focus() {
        aim("left");
        turn(-0.9);
        pitch(0.7);
      }
      function wink() {
        clearTimeout(timer);
        clearTimeout(finish);
        nod.restart();
        show("wink");
        celebrate(true);
        after(timings.wink, () => {
          show("neutral");
          schedule();
        });
        finish = window.setTimeout(() => celebrate(false), 650);
      }
      hero.addEventListener("pointermove", follow);
      hero.addEventListener("pointerleave", reset);
      work.addEventListener("focus", focus);
      work.addEventListener("blur", reset);
      const unbindTouch = bindPlayerTouch(
        button,
        (x, y) => {
          followX(x);
          followY(y);
          pressure(1);
          aim(x < -0.22 ? "left" : x > 0.22 ? "right" : "neutral");
          lean(-x * 5);
        },
        () => {
          pressure(0);
          reset();
        },
        wink,
      );

      const ribbon = hero.nextElementSibling as HTMLElement;
      const progress = { entry: introduced ? 1 : 0.1, exit: 0 };
      introduced = true;
      function reveal() {
        // Don't leave a hidden touch target over the transition on phones.
        if (phone && dissolved !== progress.exit >= 0.94) {
          dissolved = !dissolved;
          sync();
        }
        if (progress.exit <= 0) {
          sprite.style.clipPath = blocks(progress.entry);
          return;
        }
        // Break the jacket into stepped columns along the rising ribbon edge.
        const edge = ["0% 0%"];
        const count = phone ? 16 : 24;
        for (let i = 0; i < count; i++) {
          const lag =
            (count - 1 - i) / (phone ? 64 : 95) + ((i * 17) % 11) / 95;
          const y =
            gsap.utils.clamp(
              0,
              32,
              Math.round((1 - progress.exit * 1.36 + lag) * 32),
            ) * 3.125;
          edge.push(
            `${(i * 100) / count}% ${y}%`,
            `${((i + 1) * 100) / count}% ${y}%`,
          );
        }
        sprite.style.clipPath = `polygon(${edge.join(",")},100% 0%)`;
      }
      gsap.to(progress, {
        entry: 1,
        duration: phone ? 0.48 : 0.72,
        ease: "power2.out",
        onUpdate: reveal,
      });
      // Clip the foreground at the ribbon's centre line even as the camera
      // pushes the portrait beyond the section. Sample layout only on refresh.
      let ribbonHeight = ribbon.offsetHeight;
      const cut = { angle: -2.3, rise: 0 };
      function sweep() {
        const centre = ribbonHeight * (0.5 + cut.rise / 100);
        const slope = Math.tan((cut.angle * Math.PI) / 180);
        const origin = phone ? 46 : 50;
        const edge = (x: number) =>
          `calc(100% + ${centre}px + ${(x - origin) * slope}vw)`;
        hero.style.clipPath = `polygon(0 -100%,100% -100%,100% ${edge(100)},0 ${edge(0)})`;
        ribbon.style.transform = `translateY(${cut.rise}%) rotate(${cut.angle}deg)`;
      }
      sweep();
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: phone ? "top top" : "top 6%",
          end: "bottom top",
          scrub: sceneScrub(),
          invalidateOnRefresh: true,
          onRefresh: () => {
            ribbonHeight = ribbon.offsetHeight;
            sweep();
          },
        },
      });
      timeline
        .to(
          pose,
          { guide: 1, duration: 0.24, ease: "sine.inOut" },
          phone ? 0.15 : 0,
        )
        .to(
          hero.querySelectorAll("h1 [data-line]"),
          {
            xPercent: (i) => (i === 0 ? -24 : 12) * (phone ? 0.55 : 1),
            stagger: 0.055,
            duration: 0.58,
            ease: "power1.in",
          },
          0,
        )
        .to(
          hero.querySelector("h1 svg > path"),
          { strokeDashoffset: 1, duration: 0.3 },
          0,
        )
        .to(
          star,
          { rotation: 34, scale: 1.13, duration: 0.36, ease: "sine.inOut" },
          0,
        )
        // The head stays in shot as the type passes behind it.
        .to(
          button,
          {
            scale: phone ? 1.075 : 1.13,
            transformOrigin: "50% 100%",
            xPercent: phone ? -7 : -9,
            yPercent: phone ? 6 : 16,
            duration: 0.37,
            ease: "sine.inOut",
          },
          0,
        )
        .to(pose, { wind: 1, duration: 0.26, ease: "sine.in" }, 0.08)
        .to(pose, { wind: -0.46, duration: 0.19, ease: "sine.out" }, 0.34)
        .to(pose, { wind: 0, duration: 0.14 }, 0.53)
        .to(
          field.querySelectorAll("[data-bit]"),
          {
            xPercent: (i) => (i % 2 ? -1 : 1) * (phone ? 180 : 310 + i * 65),
            yPercent: (i) => (phone ? -210 - i * 42 : -460 - i * 120),
            rotation: 135,
            stagger: 0.025,
            duration: 0.5,
            ease: "power2.in",
          },
          0.09,
        )
        .to(
          button,
          {
            yPercent: phone ? 13 : 23,
            xPercent: phone ? -11 : -15,
            duration: 0.35,
          },
          0.37,
        )
        .to(
          progress,
          {
            exit: 1,
            duration: phone ? 0.34 : 0.39,
            onUpdate: reveal,
            ease: "sine.inOut",
          },
          phone ? 0.41 : 0.26,
        )
        .to(
          star,
          {
            rotation: 135,
            scale: 0.34,
            yPercent: 25,
            duration: 0.4,
            ease: "power2.inOut",
          },
          0.36,
        )
        .to(
          field.querySelector("[data-symbol]"),
          { scale: 1, rotation: 0, duration: 0.2, ease: "back.out(1.3)" },
          phone ? 0.56 : 0.43,
        )
        .to(
          field.querySelector("[data-symbol]"),
          { scale: 0, rotation: 36, yPercent: -90, duration: 0.22 },
          phone ? 0.77 : 0.68,
        )
        .to(star, { rotation: 185, scale: 0, duration: 0.18 }, 0.76)
        .to(
          cut,
          {
            angle: phone ? -4 : -6,
            rise: phone ? -24 : -62,
            onUpdate: sweep,
            duration: 0.39,
            ease: "sine.inOut",
          },
          0.14,
        )
        .to(
          cut,
          {
            angle: 0,
            rise: 0,
            duration: 0.47,
            ease: "power2.inOut",
            onUpdate: sweep,
          },
          0.53,
        );
      return () => {
        alive = false;
        delete sprite.dataset.ready;
        observer.disconnect();
        stop();
        setVisible(false);
        document.removeEventListener("visibilitychange", sync);
        hero.removeEventListener("pointermove", follow);
        hero.removeEventListener("pointerleave", reset);
        work.removeEventListener("focus", focus);
        work.removeEventListener("blur", reset);
        unbindTouch();
        sprite.style.removeProperty("clip-path");
        hero.style.removeProperty("clip-path");
        ribbon.style.removeProperty("transform");
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className={styles.player} data-cheer={celebrating}>
      <svg
        aria-hidden="true"
        data-star
        className={styles.star}
        viewBox="0 0 100 100"
        stroke="currentColor"
        strokeWidth="22"
      >
        <path d="M50 1v98M8 25.5l84 49M8 74.5l84-49" />
      </svg>
      <svg
        aria-hidden="true"
        data-symbol
        className={styles.symbol}
        viewBox="0 0 140 80"
        strokeWidth="12"
        stroke="currentColor"
        fill="none"
      >
        <path d="M44 13 14 40 44 67M96 13 126 40 96 67M80 5 60 75" />
      </svg>
      {motes.map(([x, y], i) => (
        <span
          key={i}
          data-bit
          style={{ left: x + "%", top: y + "%" }}
          aria-hidden="true"
        >
          <i />
        </span>
      ))}
      <button
        className={styles.portrait}
        type="button"
        disabled={!visible}
        aria-label="Make Vishveshvar wink"
      >
        <span data-sprite>
          <Image
            src="/images/pixel-hero-256.png"
            alt=""
            width={256}
            height={320}
            unoptimized
            preload
            draggable={false}
          />
          <canvas width={256} height={320} aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
