import { useEffect, useRef, useState } from "react";
import { Asterisk } from "./Asterisk";
import { useInView } from "../hooks/useInView";

const STATEMENT =
  "Ostrel helps finance managers eliminate manual work, gain real-time visibility into financial performance, and make faster, data-driven decisions through intelligent AI automation.";

const WORDS = STATEMENT.split(" ");

const STATS = [
  { target: 500, prefix: "", suffix: "+", label: "Companies Optimizing" },
  { target: 80, prefix: "", suffix: "%", label: "Faster Financial Reporting" },
  { target: 20, prefix: "$", suffix: "B+", label: "Financial Data Processed" },
];

function useCountUp(target: number, started: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, target]);

  return value;
}

function InlineTiles() {
  return (
    <span className="inline-tiles" aria-hidden="true">
      <span className="itile itile-l">
        <Asterisk />
      </span>
      <span className="itile itile-c">
        <Asterisk />
      </span>
      <span className="itile itile-r">
        <Asterisk />
      </span>
    </span>
  );
}

function Stat({ target, prefix, suffix, label, started }: (typeof STATS)[number] & { started: boolean }) {
  const value = useCountUp(target, started);
  return (
    <div className="stat">
      <div className="stat-value">
        {prefix}
        {value}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export function About() {
  const [lit, setLit] = useState(0);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const { ref: statsRef, inView: statsIn } = useInView<HTMLDivElement>(0.35);
  const { ref: pillRef, inView: pillIn } = useInView<HTMLDivElement>(0.4);
  const bronzeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = statementRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = -rect.height * 0.25;
      const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      setLit(Math.ceil(p * WORDS.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const onBronzeMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const panel = bronzeRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    panel.style.setProperty("--light", `${Math.max(0, Math.min(100, x))}%`);
  };

  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div ref={pillRef} className={`about-pill${pillIn ? " in" : ""}`}>
          <Asterisk size="0.7rem" />
          <span>ABOUT US</span>
        </div>

        <p className="statement" ref={statementRef}>
          {WORDS.map((word, i) => (
            <span key={`${word}-${i}`}>
              <span className={`aw${i < lit ? " is-lit" : ""}`}>{word}</span>
              {i === 0 ? (
                <>
                  {" "}
                  <InlineTiles />{" "}
                </>
              ) : (
                " "
              )}
            </span>
          ))}
        </p>

        <div className="stats" ref={statsRef}>
          {STATS.map((stat) => (
            <Stat key={stat.label} {...stat} started={statsIn} />
          ))}
        </div>
      </div>

      <div
        className="bronze"
        id="core"
        ref={bronzeRef}
        onPointerMove={onBronzeMove}
        aria-label="Ostrel Core"
      >
        <span className="bronze-light" aria-hidden="true" />
        <span className="bronze-grain" aria-hidden="true" />
        <div className="core-grid">
          <div className="core-copy">
            <div className="core-eyebrow">
              <Asterisk size="0.6rem" />
              <span>/Ostrel Core/</span>
            </div>
            <h2 className="core-title">
              Meet Core.
              <span>The calm way to approve money.</span>
            </h2>
            <p className="core-desc">
              A soft sage pebble that holds your signing key offline and glows amber only when something
              needs you. Every Growth plan includes one.
            </p>
            <ul className="core-tags">
              <li>Hardware-backed signing</li>
              <li>Amber signal light</li>
              <li>Squeeze to approve</li>
              <li>30-day battery</li>
            </ul>
            <div className="core-actions">
              <a className="core-btn core-btn-cream" href="#features">
                Explore Core <span aria-hidden="true">↗</span>
              </a>
              <a className="core-btn core-btn-maroon" href="#pricing">
                See plans
              </a>
            </div>
          </div>
          <div className="core-visual">
            <img
              src="./assets/core.jpg"
              alt="Ostrel Core device on a bronze table showing an approval prompt"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
