"use client";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

const items = [
  { big: site.rating, small: "Google rating" },
  { big: site.reviewCount, small: "Five-star reviews" },
  { big: "Same week", small: "Typical start" },
  { big: "Free", small: "No-obligation quotes" },
];

export function TrustBand() {
  return (
    <section style={{ background: "var(--forest)", color: "var(--paper)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }} className="trust-grid">
        {items.map((it, i) => (
          <Reveal key={it.small} delay={i * 0.08}>
            <div style={{ padding: "2.5rem 1.5rem", textAlign: "center", borderLeft: i === 0 ? "none" : "1px solid rgba(244,240,230,0.14)" }} className="trust-cell">
              <div className="font-display" style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 500, color: "var(--paper)", lineHeight: 1 }}>{it.big}</div>
              <div style={{ fontSize: 13, color: "var(--sage)", marginTop: 8, letterSpacing: "0.04em" }}>{it.small}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <style>{`
        @media (max-width: 700px) { .trust-grid { grid-template-columns: 1fr 1fr !important; }
          .trust-cell:nth-child(3) { border-left: none !important; } }
      `}</style>
    </section>
  );
}
