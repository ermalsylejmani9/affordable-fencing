"use client";
import { motion } from "framer-motion";
import { Phone, Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";
import { images } from "@/lib/images";

const points = [
  "A real person who turns up when he says he will",
  "Honest pricing with options to suit the budget",
  "Clean, careful work — and the mess taken away",
  "Local to Colchester, recommended by neighbours",
];

export function WhyDan() {
  return (
    <section style={{ background: "var(--forest)", color: "var(--paper)", padding: "clamp(5rem, 10vh, 8rem) 1.5rem", position: "relative", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: "clamp(2.5rem, 5vw, 5rem)", alignItems: "center" }} className="why-grid">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
          className="arch-soft" style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 5", order: 1, border: "1px solid rgba(244,240,230,0.18)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images.atWork} alt={`${site.owner} working on a garden fence in Colchester`} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </motion.div>

        {/* Copy */}
        <Reveal style={{ order: 2 }}>
          <span className="eyebrow" style={{ color: "var(--sage)" }}>Why neighbours pick us</span>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", color: "var(--paper)", lineHeight: 1.07, margin: "1rem 0 1.25rem" }}>
            Straight talking,<br /><span className="italic-accent" style={{ color: "var(--sage)" }}>and a proper job.</span>
          </h2>
          <p style={{ fontSize: "1.05rem", color: "rgba(244,240,230,0.78)", lineHeight: 1.8, maxWidth: 480, marginBottom: "2rem" }}>
            We&apos;re a small Colchester outfit led by {site.owner} — the kind of fencer your neighbour
            tells you about. The reviews say it best: professional, hard-working, and tidy, whatever
            the weather.
          </p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12, marginBottom: "2.25rem" }}>
            {points.map((p) => (
              <li key={p} style={{ display: "flex", alignItems: "flex-start", gap: 11, fontSize: 15, color: "var(--paper)" }}>
                <span style={{ width: 21, height: 21, borderRadius: "50%", background: "var(--cedar)", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}><Check size={12} /></span>
                {p}
              </li>
            ))}
          </ul>
          <a href={site.phoneHref} style={{
            display: "inline-flex", alignItems: "center", gap: 10, background: "var(--cedar)", color: "var(--paper)",
            padding: "1rem 1.9rem", borderRadius: 14, fontWeight: 600, fontSize: 15.5,
            transition: "background 0.25s, transform 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--cedar-deep)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "var(--cedar)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <Phone size={16} /> Talk to {site.owner}
          </a>
        </Reveal>
      </div>

      <style>{`@media (max-width: 880px){ .why-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; } .why-grid > div:first-child { max-width: 420px; } }`}</style>
    </section>
  );
}
