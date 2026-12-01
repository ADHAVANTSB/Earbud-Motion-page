const CUSTOMERS = [
  { name: "LIMEN&OAK", glyph: "◇", style: "serif" },
  { name: "ferro", glyph: "▲", style: "italic" },
  { name: "Northbook", glyph: "▮▮", style: "bold" },
  { name: "quarry", glyph: "◒", style: "round" },
  { name: "Velta bank", glyph: "V", style: "velta" },
  { name: "OAKRIDGE", glyph: "◆", style: "wide" },
];

export function Customers() {
  return (
    <section className="customers" id="customers">
      <div className="customers-inner">
        <div className="customers-head">
          <div className="mono-label">
            <span className="mono-star">✻</span> /Customers/
          </div>
          <p>
            Trusted by <strong>500+</strong> finance teams
          </p>
        </div>
        <div className="customer-logos" aria-label="Customer logos">
          {CUSTOMERS.map((customer) => (
            <span className={`customer-logo is-${customer.style}`} key={customer.name}>
              <span className="customer-glyph" aria-hidden="true">
                {customer.glyph}
              </span>
              {customer.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
