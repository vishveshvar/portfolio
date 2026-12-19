"use client";

import { forwardRef, useId } from "react";
import styles from "./Inquiry.module.css";

export type ScissorsRefs = {
  root: HTMLDivElement | null;
  leverUpper: SVGGElement | null;
  leverLower: SVGGElement | null;
};

type AnimatedScissorsProps = {
  className?: string;
};

/**
 * Custom mechanical SVG scissors with two crossed lever groups sharing
 * a single central pivot at (54, 34). Closed blades align along y = 34
 * with tips at (123, 34) so cutting point tracking stays exact.
 */
const AnimatedScissors = forwardRef<HTMLDivElement, AnimatedScissorsProps>(
  function AnimatedScissors({ className }, ref) {
    const uid = useId().replace(/:/g, "");
    const bladeTopGrad = `${uid}-blade-top`;
    const bladeBotGrad = `${uid}-blade-bot`;

    return (
      <div
        ref={ref}
        className={className ? `${styles.scissors} ${className}` : styles.scissors}
        aria-hidden="true"
      >
        <svg viewBox="0 0 128 68" fill="none">
          <defs>
            <linearGradient id={bladeTopGrad} x1="48" y1="22" x2="123" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f7f6eb" />
              <stop offset="55%" stopColor="#d8d7cd" />
              <stop offset="100%" stopColor="#a7a69c" />
            </linearGradient>
            <linearGradient id={bladeBotGrad} x1="48" y1="46" x2="123" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e3e2d7" />
              <stop offset="60%" stopColor="#b7b6ac" />
              <stop offset="100%" stopColor="#85847c" />
            </linearGradient>
          </defs>

          {/* Lever 1: Lower handle loop -> crossed shank -> Upper blade */}
          <g data-lever="upper">
            {/* Upper blade (cutting edge along y = 34) */}
            <path
              d="M47 34 L123 34 C117 26.5 96 24.5 64 26 L48 28 Z"
              fill={`url(#${bladeTopGrad})`}
              stroke="#141414"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M54 30.2 L112 31.8"
              stroke="#ffffff"
              strokeOpacity="0.65"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Shank + lower finger loop */}
            <path
              d="M50 32 L34 41.5"
              stroke="#141414"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <ellipse
              cx="22"
              cy="48.5"
              rx="14.5"
              ry="10.2"
              transform="rotate(-14 22 48.5)"
              fill="#141414"
              stroke="#141414"
              strokeWidth="1.5"
            />
            <ellipse
              cx="22"
              cy="48.5"
              rx="8.6"
              ry="5.2"
              transform="rotate(-14 22 48.5)"
              fill="#ceff00"
            />
          </g>

          {/* Lever 2: Upper handle loop -> crossed shank -> Lower blade */}
          <g data-lever="lower">
            {/* Lower blade (cutting edge along y = 34) */}
            <path
              d="M47 34 L123 34 C117 41.5 96 43.5 64 42 L48 40 Z"
              fill={`url(#${bladeBotGrad})`}
              stroke="#141414"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M54 37.8 L112 36.2"
              stroke="#141414"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Shank + upper finger loop */}
            <path
              d="M50 36 L34 26.5"
              stroke="#141414"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <ellipse
              cx="22"
              cy="19.5"
              rx="14.5"
              ry="10.2"
              transform="rotate(14 22 19.5)"
              fill="#141414"
              stroke="#141414"
              strokeWidth="1.5"
            />
            <ellipse
              cx="22"
              cy="19.5"
              rx="8.6"
              ry="5.2"
              transform="rotate(14 22 19.5)"
              fill="#ff54b9"
            />
          </g>

          {/* Central mechanical pivot pin */}
          <circle
            cx="54"
            cy="34"
            r="4.2"
            fill="#141414"
            stroke="#f7f6eb"
            strokeWidth="1.2"
          />
          <circle cx="54" cy="34" r="1.5" fill="#ceff00" />
        </svg>
      </div>
    );
  },
);

export default AnimatedScissors;
