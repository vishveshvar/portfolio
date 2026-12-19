"use client";

import { useState } from "react";
import { product, type StageKey } from "@/data/processStudio";
import styles from "./Process.module.css";

export default function ProjectStudio({ stage }: { stage: StageKey }) {
  const [prompt, setPrompt] = useState(0);
  const [word, setWord] = useState(product.prompts[0].seed);
  const [weight, setWeight] = useState(850);
  const [mirror, setMirror] = useState(true);
  const [phone, setPhone] = useState(false);
  const testing = stage === "test";
  const narrow = testing && phone;
  const text = word.trim().toUpperCase();
  return (
    <article
      className={styles.product}
      aria-label={product.name + " demonstration"}
      data-stage={stage}
    >
      <header>
        <strong>{product.name}</strong>
        {testing && (
          <button
            className={styles.switcher}
            aria-pressed={phone}
            onClick={() => setPhone((v) => !v)}
          >
            {phone ? "↔ Wide view" : "↕ Phone view"}
          </button>
        )}
      </header>
      <div className={styles.preview} data-narrow={narrow}>
        <div className={styles.controls}>
          {stage === "define" ? (
            <fieldset key="brief">
              <legend>{product.brief}</legend>
              {product.prompts.map(({ label, seed }, i) => (
                <button
                  key={label}
                  aria-pressed={prompt === i}
                  onClick={() => {
                    if (prompt !== i) {
                      setWord(seed);
                      setPrompt(i);
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </fieldset>
          ) : stage === "prototype" ? (
            <fieldset key="layout">
              <legend>Choose a layout</legend>
              {product.layouts.map((layout, i) => (
                <button
                  key={layout}
                  aria-pressed={mirror === Boolean(i)}
                  onClick={() => setMirror(Boolean(i))}
                >
                  {layout}
                </button>
              ))}
            </fieldset>
          ) : (
            <>
              <label>
                Poster text
                <input
                  value={word}
                  maxLength={8}
                  onChange={(e) => setWord(e.target.value)}
                  aria-invalid={!text}
                  aria-describedby={!text ? "poster-error" : undefined}
                />
                {!text && (
                  <small id="poster-error" role="alert">
                    Enter a word or initials.
                  </small>
                )}
              </label>
              <label>
                Weight
                <input
                  type="range"
                  min={100}
                  max={900}
                  step={10}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                />
              </label>
            </>
          )}
        </div>
        <div className={styles.print}>
          <svg
            role="img"
            aria-label={text ? `Poster reading ${text}` : "Empty poster"}
            viewBox="0 0 320 312"
            style={{ fontWeight: weight }}
          >
            {[0, 1, 2].map((i) => (
              <text
                key={i}
                data-reverse={mirror && i === 1 && stage !== "define"}
                x="7"
                y={99 + i * 101}
                textLength="297"
                lengthAdjust="spacingAndGlyphs"
              >
                {text || "—"}
              </text>
            ))}
          </svg>
        </div>
      </div>
    </article>
  );
}
