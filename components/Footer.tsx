"use client";
import { Phone, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "var(--forest-deep)", color: "var(--paper)", padding: "clamp(3.5rem, 7vh, 5rem) 1.5rem 6rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1.2fr", gap: "3rem", paddingBottom: "3rem", borderBottom: "1px solid rgba(244,240,230,0.14)" }} className="foot-grid">
          <div style={{ maxWidth: 340 }}>
            <Logo dark />
            <p style={{ fontSize: 14.5, color: "rgba(244,240,230,0.65)", lineHeight: 1.75, marginTop: "1.25rem" }}>
              Wood fencing, repairs and landscaping across Colchester and nearby — tidy, professional, fairly priced.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="eyebrow" style={{ color: "var(--sage)", marginBottom: 4 }}>Explore</div>
            {nav.map((l) => (
              <a key={l.href} href={l.href} style={{ fontSize: 14.5, color: "rgba(244,240,230,0.8)", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--paper)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(244,240,230,0.8)")}
              >{l.label}</a>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="eyebrow" style={{ color: "var(--sage)", marginBottom: 4 }}>Get in touch</div>
            <a href={site.phoneHref} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15, fontWeight: 600 }}>
              <Phone size={15} style={{ color: "var(--cedar)" }} /> {site.phone}
            </a>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14.5, color: "rgba(244,240,230,0.8)", maxWidth: 230, lineHeight: 1.6 }}>
              <MapPin size={15} style={{ color: "var(--cedar)", flexShrink: 0, marginTop: 3 }} /> {site.address}
            </div>
            <div style={{ fontSize: 14.5, color: "rgba(244,240,230,0.8)" }}>{site.hours}</div>
          </div>
        </div>
        <div style={{ paddingTop: "1.75rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", fontSize: 13, color: "rgba(244,240,230,0.5)" }}>
          <span>© {year} {site.name}.</span>
          <span>Colchester · Essex</span>
        </div>
      </div>
      <style>{`@media (max-width: 760px){ .foot-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; } }`}</style>
    </footer>
  );
}
