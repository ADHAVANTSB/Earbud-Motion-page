import { useState } from "react";

const PLANS = [
  {
    name: "Starter",
    description: "For lean teams closing the books themselves.",
    monthly: 49,
    annual: 39,
    note: "Billed monthly",
    annualNote: "Billed annually",
    features: [
      "2 bank & card connections",
      "AI expense categorisation",
      "Monthly close checklist",
      "Email support",
    ],
    cta: "Start free trial",
  },
  {
    name: "Growth",
    description: "For finance managers running a growing company.",
    monthly: 149,
    annual: 119,
    note: "Billed monthly",
    annualNote: "Billed annually",
    features: [
      "Unlimited connections",
      "13-week cash forecast",
      "Anomaly alerts in Slack",
      "Board-ready reports",
      "Ostrel Core device included",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Enterprise",
    description: "For multi-entity groups and controllers.",
    monthly: null,
    annual: null,
    note: "Annual contract",
    annualNote: "Annual contract",
    features: [
      "Multi-entity consolidation",
      "SSO, SCIM & audit log",
      "Custom approval policies",
      "Dedicated finance engineer",
    ],
    cta: "Talk to sales",
  },
];

export function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-inner">
        <div className="pricing-head">
          <div className="mono-label">
            <span className="mono-star">✻</span> /Pricing/
          </div>
          <h2 className="pricing-title">
            Pricing that pays <span>for itself.</span>
          </h2>
          <p className="pricing-sub">
            Every plan starts with a 14-day trial on your real data. No card required.
          </p>
        </div>

        <div className="billing-toggle" role="group" aria-label="Billing period">
          <button
            type="button"
            className={annual ? "" : "is-active"}
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
          >
            Monthly
          </button>
          <button
            type="button"
            className={annual ? "is-active" : ""}
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
          >
            Annual <span>−20%</span>
          </button>
        </div>

        <div className="price-grid">
          {PLANS.map((plan) => {
            const price = annual ? plan.annual : plan.monthly;
            return (
              <article className={`price-card${plan.featured ? " is-featured" : ""}`} key={plan.name}>
                <div className="price-top">
                  <h3>{plan.name}</h3>
                  {plan.featured && <span className="price-badge">Most popular</span>}
                </div>
                <p className="price-desc">{plan.description}</p>
                <div className="price-amount">
                  {price === null ? (
                    "Custom"
                  ) : (
                    <>
                      <span className="price-currency">$</span>
                      {price}
                      <span className="price-period">/ month</span>
                    </>
                  )}
                </div>
                <div className="price-note">{annual ? plan.annualNote : plan.note}</div>
                <ul className="price-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a
                  className="price-btn"
                  href={`mailto:hello@ostrel.com?subject=${encodeURIComponent(`Ostrel ${plan.name}`)}`}
                >
                  {plan.cta}
                </a>
              </article>
            );
          })}
        </div>
        <p className="pricing-foot">Prices in USD. Cancel anytime.</p>
      </div>
    </section>
  );
}
