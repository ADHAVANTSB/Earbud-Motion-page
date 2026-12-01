import type { CSSProperties } from "react";
import { Asterisk } from "./Asterisk";

type Variant = "plus" | "lines" | "dots" | "x" | "slot" | "grid";

type ChipSpec = {
  style: CSSProperties;
  variant: Variant;
  depth: number;
  rotate: number;
};

const CHIPS: ChipSpec[] = [
  { style: { left: "2.2%", top: "34%" }, variant: "plus", depth: 14, rotate: -6 },
  { style: { left: "6.4%", top: "57.5%" }, variant: "lines", depth: 22, rotate: 4 },
  { style: { left: "15.8%", top: "64%" }, variant: "dots", depth: 10, rotate: -3 },
  { style: { left: "19.6%", top: "30.5%" }, variant: "x", depth: 18, rotate: 8 },
  { style: { right: "22.4%", top: "32.5%" }, variant: "plus", depth: 20, rotate: 12 },
  { style: { right: "6.8%", top: "58.5%" }, variant: "slot", depth: 12, rotate: -5 },
  { style: { right: "17.2%", top: "61%" }, variant: "dots", depth: 26, rotate: 4 },
  { style: { right: "5.4%", bottom: "16%" }, variant: "grid", depth: 16, rotate: -8 },
];

function ChipFace({ variant }: { variant: Variant }) {
  if (variant === "dots") {
    return (
      <span className="chip-dots">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    );
  }
  if (variant === "grid") {
    return (
      <span className="chip-grid">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} />
        ))}
      </span>
    );
  }
  if (variant === "lines") {
    return (
      <span className="chip-lines">
        <i />
        <i />
        <i />
      </span>
    );
  }
  if (variant === "slot") {
    return (
      <span className="chip-slot">
        <i />
        <i />
        <i />
      </span>
    );
  }
  return <span className={`chip-glyph chip-glyph-${variant}`}>{variant === "plus" ? "+" : "×"}</span>;
}

export function Chips() {
  return (
    <div className="chips" aria-hidden="true">
      {CHIPS.map((chip, i) => (
        <div
          key={i}
          className={`chip chip-${chip.variant}`}
          style={
            {
              ...chip.style,
              "--depth": chip.depth,
              "--rot": `${chip.rotate}deg`,
            } as CSSProperties
          }
        >
          <ChipFace variant={chip.variant} />
        </div>
      ))}
    </div>
  );
}

export function AsteriskNode() {
  return (
    <div className="asterisk-node" aria-hidden="true">
      <div className="asterisk-node-inner">
        <Asterisk size="2.4rem" />
      </div>
    </div>
  );
}
