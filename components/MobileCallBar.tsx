"use client";
import { Phone, MessageSquareText } from "lucide-react";
import { site } from "@/lib/site";

/** Thumb-friendly persistent call/quote bar — mobile only. */
export function MobileCallBar() {
  return (
    <div className="mobile-callbar" style={{
      position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 180,
      display: "none", gap: 10, padding: "0.7rem 0.9rem calc(0.7rem + env(safe-area-inset-bottom))",
      background: "rgba(244,240,230,0.92)", backdropFilter: "blur(12px)", borderTop: "1px solid var(--line)",
    }}>
      <a href={site.phoneHref} style={{
        flex: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
        background: "var(--forest)", color: "var(--paper)", padding: "0.95rem", borderRadius: 14, fontWeight: 600, fontSize: 15,
      }}>
        <Phone size={17} /> Call {site.owner}
      </a>
      <a href="#quote" style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        background: "var(--surface)", color: "var(--forest)", border: "1px solid var(--line)", padding: "0.95rem", borderRadius: 14, fontWeight: 600, fontSize: 15,
      }}>
        <MessageSquareText size={16} /> Quote
      </a>
      <style>{`@media (max-width: 760px) { .mobile-callbar { display: flex !important; } }`}</style>
    </div>
  );
}
