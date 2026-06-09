"use client";
import { Phone, MapPin, Clock, Truck } from "lucide-react";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

export function QuoteCTA() {
  return (
    <section id="quote" style={{ background: "var(--paper-2)", padding: "clamp(5rem, 10vh, 8rem) 1.5rem", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2.5rem, 5vw, 5rem)", alignItems: "start" }} className="quote-grid">
        {/* Left */}
        <Reveal>
          <span className="eyebrow">Free quote</span>
          <h2 className="font-display" style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", color: "var(--forest)", lineHeight: 1.04, margin: "1rem 0 1.25rem" }}>
            Let&apos;s sort your<br /><span className="italic-accent" style={{ color: "var(--cedar-deep)" }}>garden out.</span>
          </h2>
          <p style={{ fontSize: "1.08rem", color: "var(--muted)", lineHeight: 1.7, maxWidth: 440, marginBottom: "2.25rem" }}>
            Call {site.owner} for a quick chat, or send a few details and we&apos;ll come and give you an honest, no-obligation price.
          </p>

          <a href={site.phoneHref} className="font-display" style={{ display: "inline-block", fontSize: "clamp(1.9rem, 4.5vw, 3rem)", fontWeight: 600, color: "var(--forest)", marginBottom: "2rem" }}>
            {site.phone}
          </a>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            {[
              { icon: <MapPin size={17} />, label: site.address },
              { icon: <Clock size={17} />, label: site.hours + " · serving Colchester & nearby" },
              { icon: <Truck size={17} />, label: "We take the old fencing away" },
            ].map((it) => (
              <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 13 }}>
                <span style={{ width: 40, height: 40, borderRadius: 12, flexShrink: 0, background: "var(--surface)", border: "1px solid var(--line)", color: "var(--cedar)", display: "flex", alignItems: "center", justifyContent: "center" }}>{it.icon}</span>
                <span style={{ fontSize: 15, color: "var(--ink)" }}>{it.label}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2rem", borderRadius: 16, overflow: "hidden", border: "1px solid var(--line)", height: 240 }}>
            <iframe
              title="AFFORDABLE Fencing & Landscaping — Colchester CO4 3GB"
              src="https://www.google.com/maps?q=Royal+Court+Colchester+CO4+3GB&output=embed"
              width="100%" height="100%" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.12} style={{ position: "relative" }}>
          <div style={{ position: "sticky", top: 100 }}>
            <ContactForm />
          </div>
        </Reveal>
      </div>

      <style>{`@media (max-width: 880px){ .quote-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } }`}</style>
    </section>
  );
}
