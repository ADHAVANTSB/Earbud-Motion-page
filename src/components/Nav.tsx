import { useEffect, useRef, useState } from "react";
import { Asterisk } from "./Asterisk";

const MENU = [
  { label: "Product", num: "01", target: "features" },
  { label: "Automation", num: "02", target: "core" },
  { label: "Pricing", num: "03", target: "pricing" },
  { label: "Customers", num: "04", target: "customers" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const goTo = (target: string) => {
    setMenuOpen(false);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="nav">
      <div className="nav-left" ref={menuRef}>
        <a className="brand" href="#top" aria-label="Ostrel home">
          <span className="logo-tile">
            <Asterisk />
          </span>
          <span className="wordmark">ostrel.</span>
        </a>
        <button
          className={`menu-btn${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        <nav id="primary-menu" className={`menu${menuOpen ? " is-open" : ""}`} aria-label="Primary">
          {MENU.map((item) => (
            <button key={item.label} type="button" onClick={() => goTo(item.target)}>
              <span>{item.label}</span>
              <span className="menu-num">{item.num}</span>
            </button>
          ))}
          <div className="menu-mobile-actions">
            <a href="#about" onClick={() => setMenuOpen(false)}>
              Log in
            </a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>
              Sign up
            </a>
          </div>
        </nav>
      </div>

      <div className="nav-right">
        <a className="nav-btn nav-login" href="#about">
          Log in
        </a>
        <a className="nav-btn nav-signup" href="#pricing">
          Sign up
        </a>
      </div>
    </header>
  );
}
