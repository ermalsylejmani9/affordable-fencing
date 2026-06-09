"use client";
import { motion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { services, site } from "@/lib/site";
import { images } from "@/lib/images";

const imgFor = [images.closeboard, images.atWork, images.topiary];

export function Services() {
  return (
    <section id="services" style={{ background: "var(--paper)", padding: "clamp(5rem, 10vh, 8rem) 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: "clamp(2.5rem, 5vh, 4rem)" }}>
            <span className="eyebrow">What we do</span>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", color: "var(--forest)", lineHeight: 1.06, marginTop: "1rem" }}>
              Fencing &amp; landscaping, <span className="italic-accent" style={{ color: "var(--cedar-deep)" }}>done right.</span>
            </h2>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="svc-grid">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
              style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 22, overflow: "hidden", display: "flex", flexDirection: "column", transition: "transform 0.3s, box-shadow 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 24px 48px -22px rgba(32,64,46,0.3)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {/* arched image */}
              <div style={{ position: "relative", padding: "1rem 1rem 0" }}>
                <div className="arch-top" style={{ position: "relative", overflow: "hidden", aspectRatio: "16 / 12", border: "1px solid var(--line)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgFor[i]} alt={s.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <span style={{ position: "absolute", top: 26, left: 26, background: "var(--paper)", color: "var(--forest)", fontFamily: "var(--font-display)", fontSize: 13, fontWeight: 600, padding: "0.25rem 0.6rem", borderRadius: 8, border: "1px solid var(--line)" }}>{s.n}</span>
              </div>

              <div style={{ padding: "1.5rem 1.6rem 1.8rem", display: "flex", flexDirection: "column", flex: 1 }}>
                <h3 className="font-display" style={{ fontSize: "1.5rem", color: "var(--forest)", marginBottom: "0.7rem", lineHeight: 1.1 }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.25rem" }}>{s.body}</p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9, marginTop: "auto" }}>
                  {s.points.map((p) => (
                    <li key={p} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: "var(--ink)" }}>
                      <span style={{ width: 18, height: 18, borderRadius: "50%", background: "var(--sage)", color: "var(--forest)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Check size={11} /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div style={{ marginTop: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, flexWrap: "wrap", textAlign: "center" }}>
            <span style={{ color: "var(--muted)", fontSize: 15 }}>Not sure what you need?</span>
            <a href={site.phoneHref} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--cedar-deep)", fontWeight: 600, fontSize: 15 }}>
              Have a chat with {site.owner} <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 900px) { .svc-grid { grid-template-columns: 1fr !important; max-width: 460px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
