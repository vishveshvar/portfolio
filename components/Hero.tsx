import Player from "./Player";
import LivingV from "./LivingV";
import pixels from "./Pixels.module.css";
import styles from "./Hero.module.css";

export function Mark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      width="1em"
      height="1em"
      stroke="currentColor"
      strokeWidth="21"
    >
      <path d="M50 1v98M8 25.5l84 49M8 74.5l84-49" />
    </svg>
  );
}

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="1.2em"
      height="1.2em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
    >
      <path d={down ? "M12 2v19m-8-8 8 8 8-8" : "M4 20 20 4M5 4h15v15"} />
    </svg>
  );
}

export default function Hero() {
  return (
    <>
      <header className={styles.header} id="top">
        <a className={styles.brand} href="#top">
          <Mark />
          vishveshvar
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#process">Process</a>
        </nav>
        <a className={styles.talk} href="#contact">
          Let’s talk <Arrow />
        </a>
      </header>
      <section className={styles.hero} aria-label="Introduction">
        <div className={styles.copy}>
          <h1 aria-label="Vishveshvar">
            <svg aria-hidden="true" viewBox="0 0 600 252" fill="currentColor">
              <LivingV />
              <text
                data-line=""
                x="-3"
                y="246"
                textLength="603"
                lengthAdjust="spacingAndGlyphs"
              >
                VESHVAR
              </text>
              <path
                d="M363 85C425 15 494 12 477 51C451 112 381 81 440 59C481 44 531 60 559 85M534 51Q554 74 563 90L516 87"
                pathLength="1"
                stroke="var(--pink)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </h1>
          <p>Creative Frontend &amp; Software Developer</p>
          <a href="#work" className="action">
            Explore my work <Arrow down />
            <span aria-hidden="true" className={pixels.spark} />
          </a>
        </div>
        <Player />
      </section>
      <div className={styles.ribbon} aria-hidden="true">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i}>
            <Mark />
            Frontend development <Mark />
            Creative coding <Mark />
            Software development
          </div>
        ))}
      </div>
    </>
  );
}
