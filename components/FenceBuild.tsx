"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const STEPS = [
  { t: "We survey & quote", d: "A look at the line, honest advice, a clear price." },
  { t: "Posts set firm", d: "Concreted in, level and true — the bit that lasts." },
  { t: "Panels fitted", d: "Closeboard or panel, lined up straight and clean." },
  { t: "Cleared & left tidy", d: "Old fencing taken away. Garden left as we found it." },
];

const BAYS = 6;
const SLATS = "repeating-linear-gradient(90deg, #bb813f 0px, #bb813f 11px, #a06c2e 11px, #a06c2e 13px)";

function Bay({ progress, index }: { progress: MotionValue<number>; index: number }) {
  const start = 0.12 + (index / BAYS) * 0.62;
  const end = start + 0.18;
  const scaleY = useTransform(progress, [start, end], [0, 1]);
  const opacity = useTransform(progress, [start, start + 0.04], [0, 1]);
  const postScale = useTransform(progress, [start - 0.04, start + 0.02], [0, 1]);

  return (
    <div style={{ position: "relative", flex: 1, height: "100%", display: "flex", alignItems: "flex-end" }}>
      <motion.div style={{
        position: "absolute", left: -5, bottom: 0, width: 10, height: "100%",
        background: "linear-gradient(180deg, #7a5532, #5d3f24)", borderRadius: "3px 3px 0 0",
        transformOrigin: "bottom", scaleY: postScale, zIndex: 2,
      }} />
      <motion.div style={{
        position: "relative", width: "100%", height: "86%",
        transformOrigin: "bottom", scaleY, opacity,
        background: SLATS, borderRadius: "4px 4px 0 0",
      }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: "22%", height: 7, background: "rgba(74,46,24,0.4)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: "20%", height: 7, background: "rgba(74,46,24,0.4)" }} />
      </motion.div>
    </div>
  );
}

function Step({ progress, index, step }: { progress: MotionValue<number>; index: number; step: { t: string; d: string } }) {
  const lo = index / STEPS.length;
  const oStart = Math.max(0, lo - 0.05);
  const o = useTransform(progress, [oStart, lo + 0.08], [0.35, 1]);
  const barScale = useTransform(progress, [lo, lo + 0.18], [0, 1]);
  return (
    <motion.div style={{ opacity: o }}>
      <div style={{ height: 3, background: "var(--line)", borderRadius: 2, overflow: "hidden", marginBottom: 14 }}>
        <motion.div style={{ width: "100%", height: "100%", background: "var(--cedar)", transformOrigin: "left", scaleX: barScale }} />
      </div>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 12, color: "var(--cedar-deep)", marginBottom: 6 }}>{`0${index + 1}`}</div>
      <div style={{ fontWeight: 600, fontSize: 15, color: "var(--forest)", marginBottom: 5 }}>{step.t}</div>
      <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.55 }}>{step.d}</div>
    </motion.div>
  );
}

export function FenceBuild() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const closeScale = useTransform(scrollYProgress, [0.72, 0.82], [0, 1]);

  return (
    <section id="process" ref={ref} style={{ background: "var(--surface)", height: "260vh", position: "relative", borderTop: "1px solid var(--line-soft)", borderBottom: "1px solid var(--line-soft)" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "5rem 1.5rem 2rem", overflow: "hidden" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%" }}>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <span className="eyebrow">How it works</span>
            <h2 className="font-display" style={{ fontSize: "clamp(1.9rem, 4vw, 3.2rem)", color: "var(--forest)", lineHeight: 1.05, marginTop: "0.85rem" }}>
              Watch your fence <span className="italic-accent" style={{ color: "var(--cedar-deep)" }}>go up.</span>
            </h2>
          </div>

          <div style={{ perspective: 1100 }}>
            <motion.div style={{ rotateX: 8, transformStyle: "preserve-3d" }}>
              <div style={{ position: "relative", height: "min(38vh, 320px)", display: "flex", alignItems: "flex-end", padding: "0 14px" }}>
                {[...Array(BAYS)].map((_, i) => <Bay key={i} progress={scrollYProgress} index={i} />)}
                <motion.div style={{ position: "absolute", right: 9, bottom: 0, width: 10, height: "86%", background: "linear-gradient(180deg, #7a5532, #5d3f24)", borderRadius: "3px 3px 0 0", transformOrigin: "bottom", scaleY: closeScale }} />
              </div>
              <div style={{ height: 14, background: "linear-gradient(180deg, #cbd4bd, #b6c2a4)", borderRadius: 4, marginTop: -2, boxShadow: "0 14px 30px -16px rgba(32,64,46,0.5)" }} />
            </motion.div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginTop: "2.5rem" }} className="fb-steps">
            {STEPS.map((s, i) => <Step key={s.t} progress={scrollYProgress} index={i} step={s} />)}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 720px){ .fb-steps { grid-template-columns: 1fr 1fr !important; gap: 1.5rem 1rem !important; } }`}</style>
    </section>
  );
}
