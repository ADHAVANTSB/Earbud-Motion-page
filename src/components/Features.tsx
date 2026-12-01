import { useState } from "react";

const FEATURES = [
  {
    title: "Expense intelligence",
    body: "Every card, receipt and vendor is classified the moment it lands, with duplicates caught before they reach the ledger.",
    points: ["Live categorisation", "Duplicate detection", "Vendor memory"],
  },
  {
    title: "Cash forecasting",
    body: "Learned payment rhythms plus your plan give you a forecast you can actually trust, with scenarios one click away.",
    points: ["Daily refresh from live balances", "Best, base and worst scenarios", "Runway alerts before they hurt"],
  },
  {
    title: "Automated reporting",
    body: "Board-ready reports assembled from your live ledger, with the variance commentary already drafted for review.",
    points: ["Monthly close pack", "Variance commentary", "Export to PDF and Sheets"],
  },
  {
    title: "Approvals",
    body: "A calm approval queue with the evidence already attached, routed by policy and signed off in one motion.",
    points: ["Policy-based routing", "One-tap approvals", "Full audit trail"],
  },
];

export function Features() {
  const [active, setActive] = useState(1);

  return (
    <section className="features" id="features">
      <div className="features-inner">
        <div className="features-head">
          <div className="mono-label">
            <span className="mono-star">✻</span> /Features/
          </div>
          <h2 className="features-title">
            One workspace for the money.
            <span>Minus the busywork.</span>
          </h2>
          <p className="features-sub">
            Ostrel connects to your banks, cards and ledger, then does the repetitive work so you can do
            the thinking.
          </p>
        </div>

        <div className="features-grid">
          <div className="feature-list">
            {FEATURES.map((feature, index) => {
              const isActive = index === active;
              return (
                <div className={`feature-item${isActive ? " is-active" : ""}`} key={feature.title}>
                  <button
                    className="feature-trigger"
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`feature-panel-${index}`}
                    onClick={() => setActive(index)}
                  >
                    <span className="feature-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="feature-name">{feature.title}</span>
                  </button>
                  {isActive && (
                    <div className="feature-panel" id={`feature-panel-${index}`}>
                      <p>{feature.body}</p>
                      <ul>
                        {feature.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="feature-visual">
            <img
              src="./assets/feature.jpg"
              alt="Ostrel cash forecast dashboard showing a 13-week runway projection"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
