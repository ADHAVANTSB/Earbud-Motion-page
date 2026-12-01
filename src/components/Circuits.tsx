const WIRES = [
  "M -40 320 H 196 Q 208 320 208 332 V 458 Q 208 470 220 470 H 414 Q 426 470 426 482 V 516",
  "M -40 540 H 150 Q 162 540 162 528 V 400 Q 162 388 174 388 H 326",
  "M -40 690 H 236 Q 248 690 248 678 V 620 Q 248 608 260 608 H 380",
  "M 118 210 H 344 Q 356 210 356 222 V 286 Q 356 298 368 298 H 424",
  "M -40 796 H 300 Q 312 796 312 784 V 744",
  "M 1480 332 H 1240 Q 1228 332 1228 344 V 462 Q 1228 474 1216 474 H 1024 Q 1012 474 1012 486 V 524",
  "M 1480 548 H 1300 Q 1288 548 1288 536 V 402 Q 1288 390 1276 390 H 1128",
  "M 1480 694 H 1214 Q 1202 694 1202 682 V 622 Q 1202 610 1190 610 H 1064",
  "M 1332 210 H 1096 Q 1084 210 1084 222 V 288 Q 1084 300 1072 300 H 1036",
];

const PULSES = [
  { d: WIRES[0], duration: "7s", delay: "0s" },
  { d: WIRES[2], duration: "9s", delay: "-3.4s" },
  { d: WIRES[5], duration: "8s", delay: "-1.6s" },
  { d: WIRES[7], duration: "11s", delay: "-6.2s" },
];

export function Circuits() {
  return (
    <svg
      className="circuits"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="var(--wire)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {WIRES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round">
        {PULSES.map((p) => (
          <path
            key={p.d}
            className="circuit-pulse"
            d={p.d}
            pathLength={1000}
            strokeDasharray="60 940"
            style={{ animationDuration: p.duration, animationDelay: p.delay }}
          />
        ))}
      </g>
    </svg>
  );
}
