import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type Segment = { label: string; value: number; color: string };

type CardData = {
  title: string;
  amount: string;
  badge: string;
  badgeNote: string;
  segments: Segment[];
};

const EXPENSES: CardData = {
  title: "Total Expenses",
  amount: "$678.23",
  badge: "10.5%",
  badgeNote: "from last month",
  segments: [
    { label: "Dining & Drinks", value: 603.19, color: "#b98a55" },
    { label: "Charity & Donations", value: 44.7, color: "#7b3237" },
    { label: "Uncategorized", value: 30, color: "#a8958d" },
  ],
};

const INCOME: CardData = {
  title: "Total Income",
  amount: "$15,000.00",
  badge: "9.5%",
  badgeNote: "from last month",
  segments: [
    { label: "Salary & Wages", value: 7000, color: "#b98a55" },
    { label: "Freelance Income", value: 7300, color: "#7b3237" },
    { label: "Uncategorized", value: 700, color: "#a8958d" },
  ],
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

function Donut({ segments }: { segments: Segment[] }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let offset = 0;
  return (
    <svg className="donut" viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="21" fill="none" stroke="#4b2b27" strokeWidth="6" />
      <g transform="rotate(-90 28 28)">
        {segments.map((segment) => {
          const pct = (segment.value / total) * 100;
          const dash = Math.max(pct - 2.4, 0);
          const el = (
            <circle
              key={segment.label}
              cx="28"
              cy="28"
              r="21"
              fill="none"
              stroke={segment.color}
              strokeWidth="6"
              strokeLinecap="butt"
              pathLength={100}
              strokeDasharray={`${dash} ${100 - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += pct;
          return el;
        })}
      </g>
      <circle cx="28" cy="28" r="15.5" fill="#351b1b" />
    </svg>
  );
}

function Card({ data, delay }: { data: CardData; delay: string }) {
  return (
    <div className="card-float" style={{ "--float-delay": delay } as CSSProperties}>
      <article className="fin-card" aria-label={data.title}>
        <div className="fin-head">
          <h3>{data.title}</h3>
          <div className="fin-tools" aria-hidden="true">
            <span className="fin-icon">
              <svg viewBox="0 0 12 12" width="10" height="10">
                <rect x="1.5" y="2.5" width="9" height="8" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M3.5 1v3M8.5 1v3M1.5 5h9" stroke="currentColor" strokeWidth="1" fill="none" />
              </svg>
            </span>
            <span className="fin-icon">
              <svg viewBox="0 0 12 12" width="10" height="10">
                <path d="M6 1v10M3 4.5h4.2a1.7 1.7 0 0 1 0 3.4H3" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M2 9.5 6 11l4-1.5" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </span>
            <span className="fin-select">
              Total
              <svg viewBox="0 0 8 5" width="7" height="5">
                <path d="m1 1 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            </span>
          </div>
        </div>
        <p className="fin-date">Feb 01, 2025 - Feb 05, 2025</p>
        <div className="fin-amount-row">
          <span className="fin-amount">{data.amount}</span>
          <span className="fin-change">
            <span className="fin-badge">▲ {data.badge}</span>
            <span className="fin-badge-note">{data.badgeNote}</span>
          </span>
        </div>
        <div className="fin-divider" />
        <div className="fin-body">
          <Donut segments={data.segments} />
          <ul className="fin-legend">
            {data.segments.map((segment) => (
              <li key={segment.label}>
                <i style={{ background: segment.color }} />
                <span>{segment.label}</span>
                <b>{money.format(segment.value)}</b>
              </li>
            ))}
          </ul>
        </div>
        <span className="fin-glare" aria-hidden="true" />
      </article>
    </div>
  );
}

export function DashboardCards() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let px = 0;
    let py = 0;
    let inside = false;

    const apply = () => {
      raf = 0;
      const cards = wrap.querySelectorAll<HTMLElement>(".fin-card");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-1, Math.min(1, (px - cx) / (rect.width * 1.35)));
        const dy = Math.max(-1, Math.min(1, (py - cy) / (rect.height * 1.8)));
        const gx = Math.max(0, Math.min(100, ((px - rect.left) / rect.width) * 100));
        const gy = Math.max(0, Math.min(100, ((py - rect.top) / rect.height) * 100));
        card.style.setProperty("--ry", `${dx * 9}deg`);
        card.style.setProperty("--rx", `${dy * -7}deg`);
        card.style.setProperty("--gx", `${gx}%`);
        card.style.setProperty("--gy", `${gy}%`);
        card.style.setProperty("--go", inside ? "1" : "0");
      });
    };

    const onMove = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
      inside = true;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      inside = false;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="dashboard-cards" ref={wrapRef} id="dashboard">
      <Card data={EXPENSES} delay="0s" />
      <Card data={INCOME} delay="-3.4s" />
    </div>
  );
}
