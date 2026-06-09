"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";
import { reviews, site } from "@/lib/site";

export function Reviews() {
  return (
    <section id="reviews" style={{ background: "var(--paper)", padding: "clamp(5rem, 10vh, 8rem) 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 3.5rem" }}>
            <span className="eyebrow">Reviews</span>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", color: "var(--forest)", lineHeight: 1.06, margin: "1rem 0 1.25rem" }}>
              Recommended, <span className="italic-accent" style={{ color: "var(--cedar-deep)" }}>again and again.</span>
            </h2>
            <div className="tag-pill" style={{ display: "inline-flex" }}>
              <span style={{ display: "flex", gap: 2 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={15} style={{ fill: "var(--cedar)", color: "var(--cedar)" }} />)}
              </span>
              <span style={{ fontWeight: 600 }}>{site.rating}</span>
              <span style={{ color: "var(--muted)" }}>· {site.reviewCount} five-star reviews</span>
            </div>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="rev-grid">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
              style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 22, padding: "2.25rem", display: "flex", flexDirection: "column", gap: "1.25rem", margin: 0 }}
            >
              <Quote size={26} style={{ color: "var(--sage)" }} />
              <p style={{ fontSize: 16, color: "var(--ink)", lineHeight: 1.7, flex: 1, fontFamily: "var(--font-display)" }}>
                &ldquo;{r.quote}&rdquo;
              </p>
              <footer style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid var(--line)", paddingTop: "1.25rem" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--forest)", color: "var(--paper)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600 }}>{r.author[0]}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--forest)" }}>{r.author}</div>
                  <div style={{ display: "flex", gap: 1, marginTop: 2 }}>
                    {[...Array(5)].map((_, j) => <Star key={j} size={11} style={{ fill: "var(--cedar)", color: "var(--cedar)" }} />)}
                  </div>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) { .rev-grid { grid-template-columns: 1fr !important; max-width: 480px; margin: 0 auto; } }
      `}</style>
    </section>
  );
}
