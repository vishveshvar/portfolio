"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { gsap } from "./motion";
import AnimatedScissors from "./AnimatedScissors";
import TicketMain from "./TicketMain";
import TicketStub from "./TicketStub";
import styles from "./Inquiry.module.css";

export type TicketCutHandle = {
  playCut: (onComplete: () => void) => void;
  reset: () => void;
};

type TicketCutSequenceProps = {
  name: string;
  company: string;
  service: string;
  locked: boolean;
};

const FLECK_INDICES = Array.from({ length: 10 }, (_, i) => i);

const TicketCutSequence = forwardRef<TicketCutHandle, TicketCutSequenceProps>(
  function TicketCutSequence({ name, company, service, locked }, ref) {
    const holderRef = useRef<HTMLDivElement>(null);
    const ticketRef = useRef<HTMLDivElement>(null);
    const mainWrapRef = useRef<HTMLDivElement>(null);
    const mainRef = useRef<HTMLDivElement>(null);
    const stubWrapRef = useRef<HTMLDivElement>(null);
    const stubRef = useRef<HTMLElement>(null);
    const scissorsRef = useRef<HTMLDivElement>(null);
    const seamSvgRef = useRef<SVGSVGElement>(null);
    const perfLineRef = useRef<SVGLineElement>(null);
    const slitShadowRef = useRef<SVGPathElement>(null);
    const topLipRef = useRef<SVGPathElement>(null);
    const botLipRef = useRef<SVGPathElement>(null);
    const fleckRefs = useRef<(HTMLSpanElement | null)[]>([]);

    const tlRef = useRef<gsap.core.Timeline | null>(null);
    const [phase, setPhase] = useState<"idle" | "cutting" | "done">("idle");

    /** Sync seam overlay geometry with current untransformed ticket size */
    const syncSeamBox = useCallback(() => {
      const ticket = ticketRef.current;
      const main = mainRef.current;
      const seam = seamSvgRef.current;
      const perf = perfLineRef.current;
      if (!ticket || !main || !seam || !perf) return null;

      const width = ticket.offsetWidth;
      const perfY = main.offsetHeight;
      const notch = Math.max(10, Math.round(width * 0.043));

      seam.style.top = `${perfY - 18}px`;
      seam.style.width = `${width}px`;
      seam.setAttribute("viewBox", `0 0 ${width} 36`);

      if (phase === "idle") {
        perf.setAttribute("x1", String(notch));
        perf.setAttribute("x2", String(Math.max(notch, width - notch)));
        perf.setAttribute("y1", "18");
        perf.setAttribute("y2", "18");
        perf.style.opacity = "1";
      }

      return { width, perfY, notch };
    }, [phase]);

    useEffect(() => {
      syncSeamBox();
      const ticket = ticketRef.current;
      const main = mainRef.current;
      if (!ticket) return;
      const ro = new ResizeObserver(() => {
        syncSeamBox();
      });
      ro.observe(ticket);
      if (main) ro.observe(main);
      return () => ro.disconnect();
    }, [syncSeamBox, name, company, service]);

    useEffect(() => {
      return () => {
        tlRef.current?.kill();
      };
    }, []);

    const clearVisualState = useCallback(() => {
      tlRef.current?.kill();
      tlRef.current = null;
      setPhase("idle");

      const ticket = ticketRef.current;
      const mainWrap = mainWrapRef.current;
      const main = mainRef.current;
      const stubWrap = stubWrapRef.current;
      const stub = stubRef.current;
      const scissors = scissorsRef.current;

      if (ticket) {
        gsap.set(ticket, { clearProps: "transform" });
        ["--rx", "--ry", "--shadow"].forEach((k) => ticket.style.removeProperty(k));
      }
      if (mainWrap) gsap.set(mainWrap, { clearProps: "transform" });
      if (main) main.style.removeProperty("clip-path");
      if (stubWrap) gsap.set(stubWrap, { clearProps: "transform,filter" });
      if (stub) stub.style.removeProperty("clip-path");

      if (scissors) {
        gsap.set(scissors, { clearProps: "all" });
        const upper = scissors.querySelector('[data-lever="upper"]');
        const lower = scissors.querySelector('[data-lever="lower"]');
        if (upper) gsap.set(upper, { clearProps: "all" });
        if (lower) gsap.set(lower, { clearProps: "all" });
      }

      fleckRefs.current.forEach((f) => {
        if (f) gsap.set(f, { clearProps: "all" });
      });

      [slitShadowRef.current, topLipRef.current, botLipRef.current].forEach(
        (el) => el?.setAttribute("d", ""),
      );

      requestAnimationFrame(() => syncSeamBox());
    }, [syncSeamBox]);

    useImperativeHandle(
      ref,
      () => ({
        reset() {
          clearVisualState();
        },

        playCut(onComplete: () => void) {
          tlRef.current?.kill();

          const ticket = ticketRef.current;
          const mainWrap = mainWrapRef.current;
          const main = mainRef.current;
          const stubWrap = stubWrapRef.current;
          const stub = stubRef.current;
          const scissors = scissorsRef.current;
          const perf = perfLineRef.current;

          if (!ticket || !mainWrap || !main || !stubWrap || !stub || !scissors || !perf) {
            setPhase("done");
            onComplete();
            return;
          }

          const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;

          const dims = syncSeamBox();
          const width = dims?.width ?? ticket.offsetWidth;
          const perfY = dims?.perfY ?? main.offsetHeight;
          const notch = dims?.notch ?? Math.round(width * 0.043);
          const isMobile = window.innerWidth <= 800;

          // Reduced-motion: clean immediate separation without moving scissors
          if (reduceMotion) {
            setPhase("done");
            perf.style.opacity = "0";
            gsap.set(ticket, { rotate: 0, rotateX: 0, rotateY: 0 });
            gsap.set(stubWrap, {
              y: isMobile ? 16 : 22,
              rotate: -2.5,
              filter: "drop-shadow(0 14px 20px rgba(20, 20, 20, 0.18))",
            });
            onComplete();
            return;
          }

          setPhase("cutting");

          // Clear live pointer variables so CSS vars never fight GSAP
          ["--rx", "--ry", "--shadow"].forEach((k) =>
            ticket.style.removeProperty(k),
          );

          const upper = scissors.querySelector<SVGGElement>('[data-lever="upper"]');
          const lower = scissors.querySelector<SVGGElement>('[data-lever="lower"]');

          const cutState = {
            progress: 0,
            slitOpen: 0,
            bladeOpen: 0,
          };

          const updateProgressiveCut = () => {
            const p = gsap.utils.clamp(0, 1, cutState.progress);
            const slit = gsap.utils.clamp(0, 1, cutState.slitOpen);
            const cutX = p * width;
            const cutPct = p * 100;

            // Update uncut dashed perforation line strictly ahead of cutX
            const startX = Math.max(notch, cutX);
            const endX = Math.max(startX, width - notch);
            perf.setAttribute("x1", startX.toFixed(1));
            perf.setAttribute("x2", endX.toFixed(1));
            perf.style.opacity = p >= 0.985 ? "0" : "1";

            // Dynamic clip-path slit behind the scissors opening between Main & Stub
            if (p <= 0.005 || slit <= 0.005) {
              main.style.removeProperty("clip-path");
              stub.style.removeProperty("clip-path");
              slitShadowRef.current?.setAttribute("d", "");
              topLipRef.current?.setAttribute("d", "");
              botLipRef.current?.setAttribute("d", "");
              return;
            }

            const mainH = Math.max(1, main.offsetHeight);
            const stubH = Math.max(1, stub.offsetHeight);
            const liftPx = 4.2 * slit;
            const dropPx = (isMobile ? 9 : 12.5) * slit;

            const leftTopY = (((mainH - liftPx) / mainH) * 100).toFixed(2);
            main.style.clipPath = `polygon(0 0, 100% 0, 100% 100%, ${cutPct.toFixed(2)}% 100%, 0 ${leftTopY}%)`;

            const leftBotY = ((dropPx / stubH) * 100).toFixed(2);
            stub.style.clipPath = `polygon(0 ${leftBotY}%, ${cutPct.toFixed(2)}% 0%, 100% 0%, 100% 100%, 0 100%)`;

            // Cut seam bevel & interior paper shadow wedge in local SVG space (y=18 is perf)
            const sx0 = Math.min(notch * 0.92, cutX);
            const yTopLeft = 18 - liftPx;
            const yBotLeft = 18 + dropPx;

            if (cutX > sx0 + 2) {
              slitShadowRef.current?.setAttribute(
                "d",
                `M ${sx0.toFixed(1)} ${yTopLeft.toFixed(1)} L ${cutX.toFixed(1)} 18 L ${sx0.toFixed(1)} ${yBotLeft.toFixed(1)} Z`,
              );
              topLipRef.current?.setAttribute(
                "d",
                `M ${sx0.toFixed(1)} ${yTopLeft.toFixed(1)} L ${cutX.toFixed(1)} 18`,
              );
              botLipRef.current?.setAttribute(
                "d",
                `M ${sx0.toFixed(1)} ${yBotLeft.toFixed(1)} L ${cutX.toFixed(1)} 18`,
              );
            }
          };

          const setBladeAngle = (deg: number) => {
            if (!upper || !lower) return;
            gsap.set(upper, { rotation: -deg, svgOrigin: "54 34" });
            gsap.set(lower, { rotation: deg, svgOrigin: "54 34" });
          };

          // Initial scissors stage position outside left edge aligned to perfY
          gsap.set(scissors, {
            x: isMobile ? 10 : -36,
            y: perfY,
            xPercent: -80,
            yPercent: -50,
            rotation: -14,
            scale: 0.85,
            opacity: 0,
          });
          setBladeAngle(4);

          const tl = gsap.timeline({
            onComplete: () => {
              setPhase("done");
              main.style.removeProperty("clip-path");
              stub.style.removeProperty("clip-path");
              slitShadowRef.current?.setAttribute("d", "");
              topLipRef.current?.setAttribute("d", "");
              botLipRef.current?.setAttribute("d", "");
              onComplete();
            },
          });

          // PHASE 01 — Preparation: straighten ticket & emphasize perforation (0.00 -> 0.30s)
          tl.to(
            ticket,
            {
              rotate: 0,
              rotateX: 0,
              rotateY: 0,
              duration: 0.3,
              ease: "power2.out",
            },
            0,
          ).fromTo(
            perf,
            { strokeWidth: 2 },
            {
              strokeWidth: 2.8,
              duration: 0.16,
              yoyo: true,
              repeat: 1,
              ease: "sine.inOut",
            },
            0.08,
          );

          // PHASE 02 — Scissors arrival & initial opening (0.20 -> 0.48s)
          tl.to(
            scissors,
            {
              x: 4,
              y: perfY,
              rotation: -4,
              scale: 1,
              opacity: 1,
              duration: 0.28,
              ease: "power3.out",
            },
            0.2,
          ).to(
            cutState,
            {
              bladeOpen: 17,
              duration: 0.22,
              ease: "power2.out",
              onUpdate: () => setBladeAngle(cutState.bladeOpen),
            },
            0.25,
          );

          // PHASE 03 & 04 — Physical cutting across perforation (5 snips, 0.48 -> 1.46s)
          const snipCount = 5;
          const cutStart = 0.48;
          const cutDuration = 0.98;
          const stepDur = cutDuration / snipCount;

          tl.to(
            cutState,
            {
              slitOpen: 1,
              duration: 0.22,
              ease: "power2.out",
              onUpdate: updateProgressiveCut,
            },
            cutStart,
          );

          for (let s = 0; s < snipCount; s++) {
            const t0 = cutStart + s * stepDur;
            const targetProgress = (s + 1) / snipCount;
            const targetX = targetProgress * (width + 6);
            const openDur = stepDur * 0.52;
            const closeDur = stepDur * 0.48;

            // Open & advance slightly toward next bite
            if (s > 0) {
              tl.to(
                cutState,
                {
                  bladeOpen: 16.5,
                  duration: openDur,
                  ease: "power1.out",
                  onUpdate: () => setBladeAngle(cutState.bladeOpen),
                },
                t0,
              ).to(
                scissors,
                {
                  rotation: -7,
                  duration: openDur,
                  ease: "power1.out",
                },
                t0,
              );
            }

            // Advance scissors & snap blades shut across perforation
            tl.to(
              scissors,
              {
                x: targetX,
                rotation: -1.5,
                duration: closeDur + (s === 0 ? openDur * 0.6 : 0),
                ease: "power2.inOut",
              },
              s === 0 ? t0 : t0 + openDur * 0.65,
            )
              .to(
                cutState,
                {
                  bladeOpen: 1.5,
                  duration: closeDur,
                  ease: "power3.in",
                  onUpdate: () => setBladeAngle(cutState.bladeOpen),
                },
                t0 + openDur,
              )
              .to(
                cutState,
                {
                  progress: targetProgress,
                  duration: closeDur,
                  ease: "power2.out",
                  onUpdate: updateProgressiveCut,
                },
                t0 + openDur * 0.7,
              );

            // Emit 2 subtle pixel/paper fragments at each snip bite
            const fA = fleckRefs.current[s * 2];
            const fB = fleckRefs.current[s * 2 + 1];
            const biteX = Math.max(notch + 6, Math.min(width - notch - 6, (s + 0.65) * (width / snipCount)));
            const biteTime = t0 + openDur + closeDur * 0.45;

            if (fA) {
              tl.fromTo(
                fA,
                { x: biteX, y: perfY, scale: 0.6, opacity: 0.9, rotation: 0 },
                {
                  x: biteX - 8 - (s % 2) * 5,
                  y: perfY + 14 + (s % 3) * 4,
                  rotation: -32,
                  scale: 1,
                  opacity: 0,
                  duration: 0.36,
                  ease: "power2.out",
                },
                biteTime,
              );
            }
            if (fB) {
              tl.fromTo(
                fB,
                { x: biteX + 3, y: perfY, scale: 0.5, opacity: 0.85, rotation: 0 },
                {
                  x: biteX + 9 + (s % 2) * 4,
                  y: perfY + 18 + (s % 2) * 5,
                  rotation: 40,
                  scale: 0.95,
                  opacity: 0,
                  duration: 0.4,
                  ease: "power2.out",
                },
                biteTime + 0.03,
              );
            }
          }

          // PHASE 05 — Final detachment & stub settle (1.44 -> 1.92s)
          const detachAt = cutStart + cutDuration - 0.02;
          tl.to(
            cutState,
            {
              slitOpen: 0,
              duration: 0.16,
              ease: "power2.out",
              onUpdate: updateProgressiveCut,
            },
            detachAt,
          )
            .to(
              mainWrap,
              {
                y: isMobile ? -3 : -5,
                rotation: 0.7,
                duration: 0.34,
                ease: "power2.out",
              },
              detachAt,
            )
            .to(
              stubWrap,
              {
                y: isMobile ? 22 : 32,
                rotation: -3.2,
                filter: "drop-shadow(0 18px 26px rgba(20, 20, 20, 0.22))",
                duration: 0.48,
                ease: "power3.out",
              },
              detachAt,
            );

          // PHASE 06 — Scissors exit cleanly after final snap (1.46 -> 1.82s)
          tl.to(
            scissors,
            {
              x: width + (isMobile ? 6 : 40),
              y: perfY + 6,
              rotation: 10,
              scale: 0.75,
              opacity: 0,
              duration: 0.34,
              ease: "power2.in",
            },
            detachAt + 0.04,
          );

          tlRef.current = tl;
        },
      }),
      [clearVisualState, syncSeamBox],
    );

    const isLocked = locked || phase !== "idle";

    return (
      <div
        ref={holderRef}
        className={styles.holder}
        aria-hidden="true"
        onPointerMove={(e) => {
          if (
            isLocked ||
            e.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ) {
            return;
          }
          const box = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width - 0.5;
          const y = (e.clientY - box.top) / box.height - 0.5;
          const style = ticketRef.current?.style;
          if (!style) return;
          style.setProperty("--rx", `${-y * 18}deg`);
          style.setProperty("--ry", `${x * 20}deg`);
          style.setProperty("--shadow", `${-x * 38}px`);
        }}
        onPointerLeave={() => {
          if (isLocked) return;
          ["--rx", "--ry", "--shadow"].forEach((key) =>
            ticketRef.current?.style.removeProperty(key),
          );
        }}
      >
        <div
          ref={ticketRef}
          className={styles.ticket}
          data-phase={phase}
          data-locked={isLocked ? "true" : "false"}
        >
          <div ref={mainWrapRef} className={styles.mainWrap}>
            <TicketMain
              ref={mainRef}
              name={name}
              company={company}
              service={service}
            />
          </div>

          <div ref={stubWrapRef} className={styles.stubWrap}>
            <TicketStub ref={stubRef} />
          </div>

          {/* Perforation & Progressive Cut Edge Overlay */}
          <svg ref={seamSvgRef} className={styles.cutSeamSvg} fill="none">
            <path ref={slitShadowRef} fill="rgba(20, 20, 20, 0.14)" />
            <line
              ref={perfLineRef}
              stroke="#141414"
              strokeWidth="2"
              strokeDasharray="6 5"
              strokeLinecap="butt"
            />
            <path
              ref={topLipRef}
              stroke="rgba(20, 20, 20, 0.35)"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              ref={botLipRef}
              stroke="rgba(20, 20, 20, 0.35)"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>

          {/* Subtle paper/pixel flecks emitted at snip points */}
          {FLECK_INDICES.map((i) => (
            <span
              key={i}
              ref={(el) => {
                fleckRefs.current[i] = el;
              }}
              className={styles.fleck}
              data-tone={i % 3 === 0 ? "ink" : "pink"}
            />
          ))}

          <AnimatedScissors ref={scissorsRef} />
        </div>
      </div>
    );
  },
);

export default TicketCutSequence;
