"use client";

import { useRef, useState } from "react";
import { services } from "@/data/portfolio";
import { Mark, Arrow } from "./Hero";
import styles from "./Services.module.css";

type Service = (typeof services)[number];

// The same star moves from masthead to playback control, data node and rotor.
function Print({ id }: { id: Service["id"] }) {
  return (
    <svg viewBox="0 0 500 400" className={styles.print} aria-hidden="true">
      {id === "web" && (
        <g>
          <text x="24" y="145" fontSize="142">
            LOUD
          </text>
          <text x="24" y="261" fontSize="152" fill="var(--pink)">
            TYPE
          </text>
          <path
            d="M32 309H458M32 325H342M32 341H402"
            stroke="currentColor"
            strokeWidth="6"
          />
          <path d="M385 300H469V382H385Z" fill="var(--ink)" />
          <path
            d="M404 363L449 318M405 318H449V362"
            stroke="var(--paper)"
            strokeWidth="7"
            fill="none"
          />
        </g>
      )}
      {id === "ui" && (
        <g className={styles.parts}>
          <g>
            <rect
              x="33"
              y="42"
              width="434"
              height="195"
              rx="16"
              fill="var(--ink)"
            />
            {Array.from({ length: 42 }, (_, i) => {
              const h =
                16 +
                Math.sin(i * 0.38) ** 2 * 90 +
                Math.cos(i * 0.83) ** 2 * 38;
              return (
                <rect
                  key={i}
                  x={60 + i * 9.1}
                  y={140 - h / 2}
                  width="5"
                  rx="2"
                  height={h}
                  fill={i < 25 ? "var(--lime)" : "var(--paper)"}
                />
              );
            })}
          </g>
          <g>
            <circle cx="85" cy="312" r="52" fill="var(--pink)" />
            <path d="M73 287L112 312 73 337Z" />
          </g>
          <g>
            <path d="M164 312H464" stroke="currentColor" strokeWidth="8" />
            <circle
              cx="340"
              cy="312"
              r="19"
              fill="var(--lime)"
              stroke="currentColor"
              strokeWidth="6"
            />
          </g>
        </g>
      )}
      {id === "app" && (
        <g stroke="currentColor" strokeWidth="6" fill="none">
          <path
            className={styles.flow}
            d="M94 111C243 111 116 288 250 288S262 111 402 111"
            pathLength="1"
          />
          <rect
            x="26"
            y="44"
            width="133"
            height="125"
            rx="8"
            fill="var(--lime)"
          />
          <path d="M26 78H159M46 108H136M46 132H96" />
          <path d="M339 72V160A65 23 0 0 0 469 160V72" fill="var(--paper)" />
          <ellipse cx="404" cy="72" rx="65" ry="23" fill="var(--pink)" />
          <path d="M339 114A65 23 0 0 0 469 114" />
          <circle cx="250" cy="288" r="74" fill="var(--ink)" />
          <path
            d="M216 288L240 312 285 264"
            stroke="var(--lime)"
            strokeWidth="11"
          />
        </g>
      )}
      {id === "motion" && (
        <g className={styles.orbit}>
          {Array.from({ length: 17 }, (_, i) => (
            <ellipse
              key={i}
              cx="250"
              cy="201"
              rx="209"
              ry="96"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              transform={`rotate(${(i - 8) * 5} 250 201)`}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

export default function Services() {
  const [selected, select] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const service = services[selected];
  return (
    <section id="services" className={styles.services}>
      <h2>
        What we can <Mark />
        <br />
        build together.
      </h2>
      <div className={styles.show}>
        <div
          className={styles.options}
          role="group"
          aria-label="Freelance services"
        >
          {services.map((item, i) => (
            <button
              key={item.id}
              aria-pressed={selected === i}
              aria-controls="service-description"
              onClick={() => select(i)}
            >
              <small aria-hidden="true" className="label">
                0{i + 1}
              </small>
              {item.title}
            </button>
          ))}
        </div>
        <div
          className={styles.stage}
          data-kind={service.id}
          aria-hidden="true"
          ref={stage}
          onPointerMove={(e) => {
            if (
              e.pointerType !== "mouse" ||
              matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            const box = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - box.left) / box.width - 0.5,
              y = (e.clientY - box.top) / box.height - 0.5;
            e.currentTarget.style.setProperty("--tilt", x * 16 + "deg");
            e.currentTarget.style.setProperty("--lift", -y * 16 + "deg");
          }}
          onPointerLeave={() => {
            stage.current?.style.removeProperty("--tilt");
            stage.current?.style.removeProperty("--lift");
          }}
        >
          <div className={styles.sheet}>
            <div className={styles.art} key={service.id}>
              <Print id={service.id} />
            </div>
            <span>
              <Mark />
            </span>
          </div>
        </div>
        <div className={styles.detail} id="service-description">
          <p aria-live="polite" aria-atomic="true">
            {service.description}
          </p>
          <a
            href="#contact"
            className="action"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey)
                document.getElementById("inquiry-" + service.id)?.click();
            }}
          >
            {service.action}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
