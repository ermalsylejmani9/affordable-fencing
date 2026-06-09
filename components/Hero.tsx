"use client";
import { motion } from "framer-motion";
import { Phone, Star, Leaf, Truck } from "lucide-react";
import { site } from "@/lib/site";
import { images } from "@/lib/images";

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] as const } }),
};

export function Hero() {
  return (
    <section id="top" style={{ background: "var(--paper)", position: "relative", overflow: "hidden", paddingTop: 78 }}>
      {/* soft organic background blooms */}
      <div aria-hidden style={{ position: "absolute", top: "8%", left: "-8%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,90,65,0.10), transparent 70%)", pointerEvents: "none" }} />
      <div aria-hidden style={{ position: "absolute", bottom: "-10%", right: "-6%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle, rgba(189,106,55,0.08), transparent 70%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3.5rem 1.5rem 4.5rem", display: "grid", gridTemplateColumns: "1.02fr 0.98fr", gap: "3.5rem", alignItems: "center", position: "relative" }} className="hero-grid">
        {/* Left */}
        <div>
          <motion.div custom={0} variants={fade} initial="hidden" animate="show" className="tag-pill" style={{ marginBottom: "1.75rem" }}>
            <span style={{ display: "flex", gap: 1 }}>
              {[...Array(4)].map((_, i) => <Star key={i} size={13} style={{ fill: "var(--cedar)", color: "var(--cedar)" }} />)}
              <Star size={13} style={{ fill: "var(--cedar)", color: "var(--cedar)", clipPath: "inset(0 30% 0 0)" }} />
            </span>
            <span style={{ fontWeight: 600 }}>{site.rating}</span>
            <span style={{ color: "var(--muted)" }}>· Trusted across Colchester</span>
          </motion.div>

          <motion.h1 custom={1} variants={fade} initial="hidden" animate="show" className="font-display"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1.02, color: "var(--forest)", marginBottom: "1.5rem" }}>
            Good fences,<br /><span className="italic-accent" style={{ color: "var(--cedar-deep)" }}>fairly priced.</span>
          </motion.h1>

          <motion.p custom={2} variants={fade} initial="hidden" animate="show"
            style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.25rem)", color: "var(--muted)", lineHeight: 1.7, maxWidth: 460, marginBottom: "2.25rem" }}>
            Wood fence installation, repairs and landscaping in Colchester — done tidily,
            done properly, and the old fencing taken away when we leave.
          </motion.p>

          <motion.div custom={3} variants={fade} initial="hidden" animate="show" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.25rem" }}>
            <a href={site.phoneHref} style={{
              display: "flex", alignItems: "center", gap: 10, background: "var(--forest)", color: "var(--paper)",
              padding: "1rem 1.9rem", borderRadius: 14, fontWeight: 600, fontSize: 15.5,
              boxShadow: "0 12px 26px -10px rgba(32,64,46,0.5)", transition: "background 0.25s, transform 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--forest-deep)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--forest)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Phone size={16} /> Call {site.owner} · {site.phone}
            </a>
            <a href="#quote" style={{
              display: "flex", alignItems: "center", gap: 9, background: "transparent", color: "var(--forest)",
              padding: "1rem 1.6rem", borderRadius: 14, fontWeight: 600, fontSize: 15.5, border: "1px solid var(--line)",
              transition: "background 0.25s, border-color 0.25s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--surface)"; e.currentTarget.style.borderColor = "var(--cedar)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "var(--line)"; }}
            >
              Get a free quote
            </a>
          </motion.div>

          <motion.div custom={4} variants={fade} initial="hidden" animate="show" style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap" }}>
            {[
              { icon: <Truck size={16} />, label: "Old fencing taken away" },
              { icon: <Leaf size={16} />, label: "Clean, tidy finish" },
              { icon: <Star size={16} />, label: "100+ five-star reviews" },
            ].map((t) => (
              <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: 13.5, fontWeight: 500 }}>
                <span style={{ color: "var(--cedar)" }}>{t.icon}</span>{t.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: arched image "window into the garden" */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: [0.33, 1, 0.68, 1] }}
          style={{ position: "relative" }} className="hero-visual"
        >
          <div className="arch-soft" style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 5", border: "1px solid var(--line)", boxShadow: "0 30px 60px -28px rgba(32,64,46,0.45)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images.heroFence} alt="A freshly installed timber garden fence in Colchester" fetchPriority="high" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(22,48,31,0.25), transparent 45%)" }} />
          </div>

          {/* Floating wood-tag rating */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.7 }}
            style={{ position: "absolute", left: -18, bottom: 28, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 16, padding: "0.9rem 1.1rem", boxShadow: "0 16px 36px -14px rgba(32,64,46,0.35)", display: "flex", alignItems: "center", gap: 12 }}>
            <span className="font-display" style={{ fontSize: "2.1rem", fontWeight: 600, color: "var(--forest)", lineHeight: 1 }}>{site.rating}</span>
            <div>
              <div style={{ display: "flex", gap: 1, marginBottom: 3 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={11} style={{ fill: "var(--cedar)", color: "var(--cedar)" }} />)}
              </div>
              <div style={{ fontSize: 11.5, color: "var(--muted)", fontWeight: 500 }}>Rated by local homeowners</div>
            </div>
          </motion.div>

          {/* Small leaf badge */}
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.85 }}
            style={{ position: "absolute", top: 22, right: -12, background: "var(--cedar)", color: "var(--paper)", borderRadius: 12, padding: "0.6rem 0.9rem", fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 7, boxShadow: "0 12px 26px -10px rgba(161,87,43,0.6)" }}>
            <Leaf size={14} /> Colchester &amp; nearby
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .hero-visual { max-width: 440px; }
        }
      `}</style>
    </section>
  );
}
