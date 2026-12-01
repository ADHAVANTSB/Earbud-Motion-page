import { Asterisk } from "./Asterisk";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#top" aria-label="Ostrel home">
          <span className="footer-mark">
            <Asterisk />
          </span>
          ostrel.
        </a>
        <nav className="footer-links" aria-label="Footer">
          <a href="#features">Product</a>
          <a href="#core">Core</a>
          <a href="#pricing">Pricing</a>
          <a href="#customers">Customers</a>
        </nav>
        <p className="footer-copy">© 2026 Ostrel Systems, Inc.</p>
        <a className="footer-top" href="#top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
