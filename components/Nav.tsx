"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        transition: "background 0.4s, box-shadow 0.4s, border-color 0.4s",
        background: scrolled ? "rgba(244,240,230,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line-soft)" : "1px solid transparent",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", height: 78, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#top"><Logo /></a>

          {/* Center pill nav */}
          <nav className="fen-nav" style={{
            display: "flex", alignItems: "center", gap: 4,
            background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999, padding: "0.3rem",
          }}>
            {nav.map((l) => (
              <a key={l.href} href={l.href} style={{
                fontSize: 14, fontWeight: 500, color: "var(--ink)", padding: "0.5rem 1rem", borderRadius: 999,
                transition: "background 0.2s, color 0.2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--paper-2)"; e.currentTarget.style.color = "var(--forest)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--ink)"; }}
              >{l.label}</a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <a href={site.phoneHref} className="fen-cta" style={{
              display: "flex", alignItems: "center", gap: 9, background: "var(--forest)", color: "var(--paper)",
              padding: "0.65rem 1.3rem", borderRadius: 999, fontWeight: 600, fontSize: 14,
              transition: "background 0.25s, transform 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--forest-deep)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--forest)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <Phone size={14} /> Call {site.owner}
            </a>
            <button onClick={() => setOpen(!open)} aria-label="Menu" className="fen-burger" style={{
              background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 999, width: 44, height: 44,
              display: "flex", alignItems: "center", justifyContent: "center", color: "var(--forest)", cursor: "pointer",
            }}>{open ? <X size={19} /> : <Menu size={19} />}</button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            style={{ position: "fixed", inset: 0, zIndex: 199, background: "var(--paper)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "2rem" }}>
            <nav style={{ display: "flex", flexDirection: "column", gap: 4, maxWidth: 1200, margin: "0 auto", width: "100%" }}>
              {nav.map((l, i) => (
                <motion.a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + i * 0.06 }}
                  className="font-display" style={{ fontSize: "clamp(2rem, 8vw, 3rem)", fontWeight: 500, color: "var(--forest)", padding: "0.35rem 0" }}>{l.label}</motion.a>
              ))}
              <a href={site.phoneHref} style={{ marginTop: "1.5rem", display: "inline-flex", alignItems: "center", gap: 10, color: "var(--cedar-deep)", fontSize: 18, fontWeight: 600 }}>
                <Phone size={18} /> {site.phone}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 940px) { .fen-nav { display: none !important; } }
        @media (min-width: 941px) { .fen-burger { display: none !important; } }
        @media (max-width: 520px) { .fen-cta { display: none !important; } }
      `}</style>
    </>
  );
}
