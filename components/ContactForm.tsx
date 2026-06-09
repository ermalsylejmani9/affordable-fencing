"use client";
import { motion } from "framer-motion";
import { Phone, MessageSquare, Clock, Check } from "lucide-react";
import { site } from "@/lib/site";

const points = [
  "Free, no-obligation quote",
  "Friendly advice from Dan himself",
  "Tidy, professional, on-time",
];

/** Click-to-call panel — phone is the primary conversion for this trade. */
export function ContactForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 20, padding: "2.5rem" }}
    >
      <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--cedar)", marginBottom: "0.75rem" }}>
        Get your free quote
      </div>
      <h3 className="font-display" style={{ fontSize: "1.9rem", color: "var(--forest)", lineHeight: 1.1, marginBottom: "0.75rem" }}>
        Call Dan for a quote
      </h3>
      <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.7, marginBottom: "1.75rem" }}>
        The quickest way to get sorted. Tell Dan what you need — fencing, repairs or landscaping —
        and he&apos;ll give you straight, honest advice and a free quote.
      </p>

      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
        {points.map((p) => (
          <li key={p} style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 14.5, color: "var(--ink)" }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--forest)", color: "var(--paper)", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Check size={13} />
            </span>
            {p}
          </li>
        ))}
      </ul>

      <a href={site.phoneHref} style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 11,
        background: "var(--forest)", color: "var(--paper)", borderRadius: 999,
        padding: "1.15rem", fontSize: 19, fontWeight: 700, letterSpacing: "0.01em",
        transition: "background 0.25s, transform 0.15s",
      }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--forest-deep)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "var(--forest)"; e.currentTarget.style.transform = "translateY(0)"; }}
      >
        <Phone size={19} /> {site.phone}
      </a>

      <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.85rem" }}>
        <a href={`sms:${site.phoneHref.replace("tel:", "")}`} style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          border: "1px solid var(--line)", color: "var(--forest)", borderRadius: 999,
          padding: "0.85rem", fontSize: 14.5, fontWeight: 600, transition: "border-color 0.2s",
        }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--cedar)")}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--line)")}
        >
          <MessageSquare size={15} /> Text instead
        </a>
      </div>

      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, fontSize: 12.5, color: "var(--faint)", marginTop: "1.1rem" }}>
        <Clock size={13} /> {site.hours} · {site.area}
      </p>
    </motion.div>
  );
}
