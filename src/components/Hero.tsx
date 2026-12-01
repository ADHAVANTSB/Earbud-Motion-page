import { useEffect, useRef } from "react";
import { Circuits } from "./Circuits";
import { AsteriskNode, Chips } from "./Decorations";
import { HandStage } from "./HandStage";
import { DashboardCards } from "./DashboardCards";

const HEADLINE = [
  { text: "Smarter", tone: "" },
  { text: "Financial", tone: " taupe" },
  { text: "Management", tone: "", line: true },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    const apply = () => {
      raf = 0;
      hero.style.setProperty("--px", tx.toFixed(4));
      hero.style.setProperty("--py", ty.toFixed(4));
    };
    const onMove = (event: PointerEvent) => {
      tx = (event.clientX / window.innerWidth - 0.5) * 2;
      ty = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <Circuits />
      <Chips />
      <AsteriskNode />

      <div className="hero-copy">
        <p className="backed">
          Backed by
          <span className="f-tile" aria-hidden="true">
            F
          </span>
          <span className="backed-name">Fernhollow</span>
        </p>

        <h1 className="headline" aria-label="Smarter Financial Management">
          <span className="headline-line">
            {HEADLINE.slice(0, 2).map((word, i) => (
              <span className="word-mask" key={word.text}>
                <span className={`word${word.tone}`} style={{ animationDelay: `${0.12 + i * 0.09}s` }}>
                  {word.text}
                </span>
              </span>
            ))}
          </span>
          <span className="headline-line">
            <span className="word-mask">
              <span className="word" style={{ animationDelay: "0.3s" }}>
                Management
              </span>
            </span>
          </span>
        </h1>

        <p className="hero-sub">
          Gain complete and confident control over each of your valuable assets with ease.
        </p>

        <div className="hero-ctas">
          <a className="btn btn-maroon" href="#pricing">
            Get started
          </a>
          <a className="btn btn-white" href="mailto:hello@ostrel.com?subject=Demo%20request">
            Request demo
          </a>
        </div>
      </div>

      <HandStage />

      <div className="hero-bottom">
        <div className="hero-info">
          <div className="mono-label">
            <span className="mono-star">✻</span> /Info/
          </div>
          <p>
            <span className="info-ink">Ostrel helps finance managers automate manual work,</span>{" "}
            <span className="info-muted">
              gain real-time visibility into financial performance, and make faster, data-driven decisions
              with intelligent AI-powered automation.
            </span>
          </p>
        </div>
        <DashboardCards />
      </div>
    </section>
  );
}
