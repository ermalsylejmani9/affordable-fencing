"use client";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { images } from "@/lib/images";

const tiles = [
  { img: images.closeboard, cap: "Closeboard fence — Colchester", ratio: "3 / 4" },
  { img: images.boxGarden, cap: "Garden landscaping", ratio: "3 / 4" },
  { img: images.fenceWarm, cap: "Timber fencing", ratio: "3 / 4" },
  { img: images.gardenPath, cap: "Borders & paths", ratio: "3 / 4" },
];

export function Gallery() {
  return (
    <section id="work" style={{ background: "var(--paper)", padding: "clamp(5rem, 10vh, 8rem) 1.5rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.25rem", marginBottom: "clamp(2.5rem, 5vh, 4rem)" }}>
            <div>
              <span className="eyebrow">Recent work</span>
              <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.4rem)", color: "var(--forest)", lineHeight: 1.06, marginTop: "1rem" }}>
                Gardens we&apos;re <span className="italic-accent" style={{ color: "var(--cedar-deep)" }}>proud of.</span>
              </h2>
            </div>
            <p style={{ maxWidth: 300, color: "var(--muted)", fontSize: 14.5, lineHeight: 1.7 }}>
              A few recent fencing and landscaping jobs around Colchester and Essex.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }} className="gal-grid">
          {tiles.map((t, i) => (
            <motion.figure
              key={t.cap}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.33, 1, 0.68, 1] }}
              style={{ margin: 0, transform: i % 2 === 1 ? "translateY(28px)" : "none" }}
              className="gal-item"
            >
              <div className="arch-top" style={{ position: "relative", overflow: "hidden", aspectRatio: t.ratio, border: "1px solid var(--line)", boxShadow: "0 18px 40px -22px rgba(32,64,46,0.3)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt={t.cap} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s var(--ease-soft)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
              </div>
              <figcaption style={{ marginTop: 14, fontSize: 13.5, color: "var(--muted)", textAlign: "center" }}>{t.cap}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) { .gal-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .gal-grid { grid-template-columns: 1fr !important; max-width: 360px; margin: 0 auto; } .gal-item { transform: none !important; } }
      `}</style>
    </section>
  );
}
